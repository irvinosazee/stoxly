import { NextRequest, NextResponse } from 'next/server'
import { fetchCompanyOverview, type CompanyOverview } from '@/lib/alpha-vantage'

// GET /api/stocks/overview - Fetch company overview data
// Query parameters: symbol (required)
// Example: /api/stocks/overview?symbol=AAPL
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const symbol = searchParams.get('symbol')?.toUpperCase()

        if (!symbol) {
            return NextResponse.json(
                { error: 'Missing symbol parameter. Use ?symbol=AAPL' },
                { status: 400 }
            )
        }

        const companyOverview = await fetchCompanyOverview(symbol)

        return NextResponse.json(companyOverview)

    } catch (error) {
        console.error('Error in /api/stocks/overview:', error)
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        )
    }
}