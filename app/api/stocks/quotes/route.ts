import { NextRequest, NextResponse } from 'next/server'
import { alphaVantageClient } from '@/lib/alpha-vantage'

// GET /api/stocks/quotes?symbols=AAPL,GOOGL,MSFT
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const symbolsParam = searchParams.get('symbols')

        if (!symbolsParam) {
            return NextResponse.json(
                { error: 'Missing symbols parameter. Use ?symbols=AAPL,GOOGL,MSFT' },
                { status: 400 }
            )
        }

        const symbols = symbolsParam.split(',').map(s => s.trim().toUpperCase())

        if (symbols.length === 0) {
            return NextResponse.json(
                { error: 'No valid symbols provided' },
                { status: 400 }
            )
        }

        console.log(`📊 API: Fetching quotes for ${symbols.length} symbols: ${symbols.join(', ')}`)

        // Get quotes from Alpha Vantage (mix of real-time and fallback)
        const quotes = await alphaVantageClient.getMultipleQuotes(symbols)

        // Transform to simple format for frontend
        const result = Object.fromEntries(
            Object.entries(quotes).map(([symbol, quote]) => [
                symbol,
                {
                    symbol: quote.symbol,
                    price: quote.price,
                    change: quote.change,
                    changePercent: quote.changePercent,
                    isRealTime: quote.price > 0, // Basic indicator
                }
            ])
        )

        console.log(`✅ API: Successfully returned data for ${Object.keys(result).length} symbols`)

        return NextResponse.json(result, {
            headers: {
                'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
            },
        })
    } catch (error) {
        console.error('Error fetching stock quotes:', error)
        return NextResponse.json(
            { error: 'Failed to fetch stock quotes' },
            { status: 500 }
        )
    }
}