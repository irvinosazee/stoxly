// API utility functions for frontend

// Currency conversion (USD to NGN)
const USD_TO_NGN_RATE = 1650 // 1 USD = 1650 NGN (approximate rate)

export function convertUSDToNGN(usdAmount: number): number {
    return usdAmount * USD_TO_NGN_RATE
}

export function formatNaira(amount: number): string {
    return `₦${amount.toLocaleString("en-NG", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`
}

export interface Investment {
    id: number
    stockSymbol: string
    stockName: string
    buyPrice: number // in NGN
    quantity: number
    investedAt: string
}

export interface StockQuote {
    symbol: string
    name: string
    price: number // USD price from API
    priceNGN: number // Converted to NGN
    changePercent: number
    change: number // USD change
    changeNGN: number // Converted to NGN
    previousClose: number
    high: number
    low: number
    volume: number
}

export interface PortfolioStock extends Investment {
    currentPrice: number // Current price in NGN
    currentValue: number // Current value in NGN
    gainLoss: number // Gain/Loss in NGN
    gainLossPercent: number
    // Aliases for backward compatibility
    symbol: string
    name: string
    shares: number
}

// Fetch all investments from API
export async function fetchInvestments(): Promise<Investment[]> {
    try {
        const response = await fetch('/api/investments')
        if (!response.ok) {
            throw new Error('Failed to fetch investments')
        }
        return await response.json()
    } catch (error) {
        console.error('Error fetching investments:', error)
        return []
    }
}

// Fetch current stock quotes
export async function fetchStockQuotes(symbols: string[]): Promise<StockQuote[]> {
    try {
        if (symbols.length === 0) return []

        const symbolsParam = symbols.join(',')
        const response = await fetch(`/api/stocks?symbols=${symbolsParam}`)

        if (!response.ok) {
            throw new Error('Failed to fetch stock quotes')
        }

        const quotes = await response.json()

        // Convert USD prices to NGN
        return quotes.map((quote: any) => ({
            ...quote,
            priceNGN: convertUSDToNGN(quote.price),
            changeNGN: convertUSDToNGN(quote.change),
        }))
    } catch (error) {
        console.error('Error fetching stock quotes:', error)
        return []
    }
}

// Add new investment
export async function addInvestment(investment: Omit<Investment, 'id' | 'investedAt'>): Promise<Investment | null> {
    try {
        const response = await fetch('/api/investments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(investment),
        })

        if (!response.ok) {
            throw new Error('Failed to add investment')
        }

        return await response.json()
    } catch (error) {
        console.error('Error adding investment:', error)
        return null
    }
}

// Fetch popular stocks for market display
export async function fetchPopularStocks(): Promise<StockQuote[]> {
    const popularSymbols = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA']
    return fetchStockQuotes(popularSymbols)
}

// Combine investments with current prices to get portfolio data
export async function fetchPortfolioData(): Promise<PortfolioStock[]> {
    try {
        const investments = await fetchInvestments()
        if (investments.length === 0) return []

        const symbols = investments.map(inv => inv.stockSymbol)
        const quotes = await fetchStockQuotes(symbols)

        // Create a map for quick lookup
        const quoteMap = new Map(quotes.map(quote => [quote.symbol, quote]))

        // Combine investment data with current prices (all in NGN)
        const portfolioStocks: PortfolioStock[] = investments.map(investment => {
            const quote = quoteMap.get(investment.stockSymbol)
            // Use NGN prices for calculations
            const currentPriceNGN = quote?.priceNGN || investment.buyPrice
            const currentValue = currentPriceNGN * investment.quantity
            const gainLoss = (currentPriceNGN - investment.buyPrice) * investment.quantity
            const gainLossPercent = ((currentPriceNGN - investment.buyPrice) / investment.buyPrice) * 100

            return {
                ...investment,
                currentPrice: currentPriceNGN,
                currentValue,
                gainLoss,
                gainLossPercent,
                // Add aliases for compatibility
                symbol: investment.stockSymbol,
                name: investment.stockName,
                shares: investment.quantity,
            }
        })

        return portfolioStocks
    } catch (error) {
        console.error('Error fetching portfolio data:', error)
        return []
    }
}

// Calculate portfolio summary statistics
export function calculatePortfolioStats(portfolioStocks: PortfolioStock[]) {
    const totalInvested = portfolioStocks.reduce((sum, stock) => sum + (stock.buyPrice * stock.quantity), 0)
    const totalCurrent = portfolioStocks.reduce((sum, stock) => sum + stock.currentValue, 0)
    const totalGainLoss = totalCurrent - totalInvested
    const totalGainLossPercent = totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0

    return {
        totalInvested,
        totalCurrent,
        totalGainLoss,
        totalGainLossPercent,
        totalStocks: portfolioStocks.length,
    }
}