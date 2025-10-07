// Alpha Vantage API utility functions
export interface StockQuote {
    symbol: string
    name: string
    price: number
    changePercent: number
    change: number
    previousClose: number
    high: number
    low: number
    volume: number
}

export interface HistoricalDataPoint {
    date: string
    close: number
    open: number
    high: number
    low: number
    volume: number
}

export interface StockHistory {
    symbol: string
    history: HistoricalDataPoint[]
}

export interface CompanyOverview {
    symbol: string
    name: string
    description: string
    sector: string
    industry: string
    marketCapitalization: string
    peRatio: string
    dividendYield: string
}

// Alpha Vantage API configuration
const ALPHA_VANTAGE_API_KEY = process.env.ALPHA_VANTAGE_API_KEY
const ALPHA_VANTAGE_BASE_URL = 'https://www.alphavantage.co/query'

// Simple in-memory cache
const cache = new Map<string, { data: any; timestamp: number }>()

// Cache durations (in milliseconds)
export const CACHE_DURATIONS = {
    QUOTE: 60000, // 1 minute for quotes
    HISTORY: 300000, // 5 minutes for historical data
    OVERVIEW: 3600000, // 1 hour for company overview
} as const

// Generic cache helper
function getCachedData<T>(cacheKey: string, duration: number): T | null {
    const cached = cache.get(cacheKey)
    if (cached && (Date.now() - cached.timestamp < duration)) {
        return cached.data
    }
    return null
}

function setCachedData<T>(cacheKey: string, data: T): void {
    cache.set(cacheKey, {
        data,
        timestamp: Date.now(),
    })
}

// API request helper with error handling
async function makeAlphaVantageRequest(params: Record<string, string>): Promise<any> {
    if (!ALPHA_VANTAGE_API_KEY) {
        throw new Error('Alpha Vantage API key not configured')
    }

    const searchParams = new URLSearchParams({
        ...params,
        apikey: ALPHA_VANTAGE_API_KEY,
    })

    const url = `${ALPHA_VANTAGE_BASE_URL}?${searchParams.toString()}`

    try {
        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()

        // Check for API rate limit or error
        if (data.Note) {
            throw new Error(`Alpha Vantage Rate Limit: ${data.Note}`)
        }

        if (data['Error Message']) {
            throw new Error(`Alpha Vantage Error: ${data['Error Message']}`)
        }

        return data
    } catch (error) {
        console.error('Alpha Vantage API request failed:', error)
        throw error
    }
}

// Fetch stock quote
export async function fetchStockQuote(symbol: string): Promise<StockQuote> {
    const cacheKey = `quote_${symbol}`

    // Check cache first
    const cached = getCachedData<StockQuote>(cacheKey, CACHE_DURATIONS.QUOTE)
    if (cached) {
        return cached
    }

    const data = await makeAlphaVantageRequest({
        function: 'GLOBAL_QUOTE',
        symbol,
    })

    const quote = data['Global Quote']
    if (!quote) {
        throw new Error(`No quote data found for symbol: ${symbol}`)
    }

    // Parse the Alpha Vantage response
    const stockQuote: StockQuote = {
        symbol: quote['01. symbol'],
        name: quote['01. symbol'], // Alpha Vantage doesn't provide company name in GLOBAL_QUOTE
        price: parseFloat(quote['05. price']),
        changePercent: parseFloat(quote['10. change percent'].replace('%', '')),
        change: parseFloat(quote['09. change']),
        previousClose: parseFloat(quote['08. previous close']),
        high: parseFloat(quote['03. high']),
        low: parseFloat(quote['04. low']),
        volume: parseInt(quote['06. volume']),
    }

    // Cache the result
    setCachedData(cacheKey, stockQuote)

    return stockQuote
}

// Fetch historical stock data
export async function fetchStockHistory(
    symbol: string,
    outputSize: 'compact' | 'full' = 'compact'
): Promise<StockHistory> {
    const cacheKey = `history_${symbol}_${outputSize}`

    // Check cache first
    const cached = getCachedData<StockHistory>(cacheKey, CACHE_DURATIONS.HISTORY)
    if (cached) {
        return cached
    }

    const data = await makeAlphaVantageRequest({
        function: 'TIME_SERIES_DAILY_ADJUSTED',
        symbol,
        outputsize: outputSize,
    })

    const timeSeries = data['Time Series (Daily)']
    if (!timeSeries) {
        throw new Error(`No time series data found for symbol: ${symbol}`)
    }

    // Parse the time series data
    const history: HistoricalDataPoint[] = []

    for (const [date, values] of Object.entries(timeSeries)) {
        const dataPoint: HistoricalDataPoint = {
            date,
            close: parseFloat((values as any)['5. adjusted close']),
            open: parseFloat((values as any)['1. open']),
            high: parseFloat((values as any)['2. high']),
            low: parseFloat((values as any)['3. low']),
            volume: parseInt((values as any)['6. volume']),
        }
        history.push(dataPoint)
    }

    // Sort by date (most recent first)
    history.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    const stockHistory: StockHistory = {
        symbol,
        history,
    }

    // Cache the result
    setCachedData(cacheKey, stockHistory)

    return stockHistory
}

// Fetch company overview (optional - for future features)
export async function fetchCompanyOverview(symbol: string): Promise<CompanyOverview> {
    const cacheKey = `overview_${symbol}`

    // Check cache first
    const cached = getCachedData<CompanyOverview>(cacheKey, CACHE_DURATIONS.OVERVIEW)
    if (cached) {
        return cached
    }

    const data = await makeAlphaVantageRequest({
        function: 'OVERVIEW',
        symbol,
    })

    if (!data.Symbol) {
        throw new Error(`No company overview data found for symbol: ${symbol}`)
    }

    const overview: CompanyOverview = {
        symbol: data.Symbol,
        name: data.Name,
        description: data.Description,
        sector: data.Sector,
        industry: data.Industry,
        marketCapitalization: data.MarketCapitalization,
        peRatio: data.PERatio,
        dividendYield: data.DividendYield,
    }

    // Cache the result
    setCachedData(cacheKey, overview)

    return overview
}

// Batch fetch multiple stock quotes with rate limiting
export async function fetchMultipleStockQuotes(
    symbols: string[],
    delayBetweenRequests: number = 200
): Promise<(StockQuote | null)[]> {
    const quotes: (StockQuote | null)[] = []

    for (let i = 0; i < symbols.length; i++) {
        try {
            const quote = await fetchStockQuote(symbols[i])
            quotes.push(quote)
        } catch (error) {
            console.error(`Failed to fetch quote for ${symbols[i]}:`, error)
            quotes.push(null)
        }

        // Add delay between requests to avoid rate limiting
        if (i < symbols.length - 1 && delayBetweenRequests > 0) {
            await new Promise(resolve => setTimeout(resolve, delayBetweenRequests))
        }
    }

    return quotes
}

// Clear cache (useful for testing or manual refresh)
export function clearCache(): void {
    cache.clear()
}

// Get cache stats (useful for debugging)
export function getCacheStats(): { size: number; keys: string[] } {
    return {
        size: cache.size,
        keys: Array.from(cache.keys()),
    }
}