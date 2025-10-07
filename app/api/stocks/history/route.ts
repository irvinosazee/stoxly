import { NextRequest, NextResponse } from 'next/server'
import { fetchStockHistory, type StockHistory } from '@/lib/alpha-vantage'

// GET /api/stocks/history - Fetch historical stock data
// Query parameters: 
//   - symbol (required): stock symbol
//   - outputsize (optional): 'compact' (last ~100 days) or 'full' (full history)
//   - days (optional): limit number of days to return
// Example: /api/stocks/history?symbol=AAPL&outputsize=compact&days=30
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const symbol = searchParams.get('symbol')?.toUpperCase()
        const outputSize = (searchParams.get('outputsize') as 'compact' | 'full') || 'compact'
        const daysLimit = searchParams.get('days') ? parseInt(searchParams.get('days')!) : null

        if (!symbol) {
            return NextResponse.json(
                { error: 'Missing symbol parameter. Use ?symbol=AAPL' },
                { status: 400 }
            )
        }

        if (outputSize !== 'compact' && outputSize !== 'full') {
            return NextResponse.json(
                { error: 'Invalid outputsize. Use "compact" or "full"' },
                { status: 400 }
            )
        }

        const stockHistory = await fetchStockHistory(symbol, outputSize)

        // Limit the number of days if specified
        if (daysLimit && daysLimit > 0) {
            stockHistory.history = stockHistory.history.slice(0, daysLimit)
        }

        return NextResponse.json(stockHistory)

    } catch (error) {
        console.error('Error in /api/stocks/history:', error)
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        )
    }
}