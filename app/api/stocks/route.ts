import { NextRequest, NextResponse } from 'next/server'
import { fetchMultipleStockQuotes, type StockQuote } from '@/lib/alpha-vantage'

// GET /api/stocks - Fetch current stock prices
// Query parameters: symbols (comma-separated list of stock symbols)
// Example: /api/stocks?symbols=AAPL,MSFT,GOOGL
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const symbolsParam = searchParams.get('symbols')

        if (!symbolsParam) {
            return NextResponse.json(
                { error: 'Missing symbols parameter. Use ?symbols=AAPL,MSFT,GOOGL' },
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

        // Limit to 5 symbols per request to avoid rate limits
        if (symbols.length > 5) {
            return NextResponse.json(
                { error: 'Maximum 5 symbols allowed per request' },
                { status: 400 }
            )
        }

        // Fetch quotes for all symbols using utility function
        const quotes = await fetchMultipleStockQuotes(symbols, 200)

        // Filter out null results and return valid quotes
        const validQuotes = quotes.filter((quote): quote is StockQuote => quote !== null)

        return NextResponse.json(validQuotes)

    } catch (error) {
        console.error('Error in /api/stocks:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}