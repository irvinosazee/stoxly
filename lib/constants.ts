// Popular stock symbols for testing and development
export const POPULAR_STOCKS = [
    { symbol: 'AAPL', name: 'Apple Inc.' },
    { symbol: 'MSFT', name: 'Microsoft Corporation' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.' },
    { symbol: 'TSLA', name: 'Tesla Inc.' },
    { symbol: 'META', name: 'Meta Platforms Inc.' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation' },
    { symbol: 'NFLX', name: 'Netflix Inc.' },
    { symbol: 'AMD', name: 'Advanced Micro Devices Inc.' },
    { symbol: 'CRM', name: 'Salesforce Inc.' },
] as const

// Sample investment data for development/testing
export const SAMPLE_INVESTMENTS = [
    {
        stockSymbol: 'AAPL',
        stockName: 'Apple Inc.',
        buyPrice: 150.25,
        quantity: 10,
    },
    {
        stockSymbol: 'MSFT',
        stockName: 'Microsoft Corporation',
        buyPrice: 280.75,
        quantity: 5,
    },
    {
        stockSymbol: 'TSLA',
        stockName: 'Tesla Inc.',
        buyPrice: 220.50,
        quantity: 3,
    },
] as const

// Market sectors for categorization
export const MARKET_SECTORS = [
    'Technology',
    'Healthcare',
    'Financial Services',
    'Consumer Discretionary',
    'Communication Services',
    'Industrials',
    'Consumer Staples',
    'Energy',
    'Utilities',
    'Real Estate',
    'Materials',
] as const

// Alpha Vantage API function types for reference
export const ALPHA_VANTAGE_FUNCTIONS = {
    // Core Stock Data
    GLOBAL_QUOTE: 'GLOBAL_QUOTE',
    TIME_SERIES_DAILY: 'TIME_SERIES_DAILY',
    TIME_SERIES_DAILY_ADJUSTED: 'TIME_SERIES_DAILY_ADJUSTED',
    TIME_SERIES_WEEKLY: 'TIME_SERIES_WEEKLY',
    TIME_SERIES_MONTHLY: 'TIME_SERIES_MONTHLY',

    // Company Fundamentals
    OVERVIEW: 'OVERVIEW',
    INCOME_STATEMENT: 'INCOME_STATEMENT',
    BALANCE_SHEET: 'BALANCE_SHEET',
    CASH_FLOW: 'CASH_FLOW',

    // Technical Indicators
    SMA: 'SMA', // Simple Moving Average
    EMA: 'EMA', // Exponential Moving Average
    RSI: 'RSI', // Relative Strength Index
    MACD: 'MACD', // Moving Average Convergence Divergence

    // Market Data
    SECTOR: 'SECTOR',
} as const

// Response format helpers
export interface APIResponse<T = any> {
    success: boolean
    data?: T
    error?: string
    timestamp: string
}

export function createSuccessResponse<T>(data: T): APIResponse<T> {
    return {
        success: true,
        data,
        timestamp: new Date().toISOString(),
    }
}

export function createErrorResponse(error: string): APIResponse {
    return {
        success: false,
        error,
        timestamp: new Date().toISOString(),
    }
}