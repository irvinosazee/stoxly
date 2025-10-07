import { NextResponse } from 'next/server'
import { getCacheStats, clearCache } from '@/lib/alpha-vantage'

// GET /api/test - Test endpoint to verify API functionality
export async function GET() {
    try {
        const cacheStats = getCacheStats()

        return NextResponse.json({
            status: 'OK',
            timestamp: new Date().toISOString(),
            environment: {
                nodeEnv: process.env.NODE_ENV,
                alphaVantageConfigured: !!process.env.ALPHA_VANTAGE_API_KEY,
            },
            cache: cacheStats,
            endpoints: {
                stocks: '/api/stocks?symbols=AAPL,MSFT',
                history: '/api/stocks/history?symbol=AAPL&days=30',
                overview: '/api/stocks/overview?symbol=AAPL',
                investments: '/api/investments',
            },
        })
    } catch (error) {
        console.error('Error in test endpoint:', error)
        return NextResponse.json(
            {
                status: 'ERROR',
                error: error instanceof Error ? error.message : 'Unknown error',
                timestamp: new Date().toISOString(),
            },
            { status: 500 }
        )
    }
}

// DELETE /api/test - Clear cache (for testing purposes)
export async function DELETE() {
    try {
        clearCache()
        return NextResponse.json({
            status: 'Cache cleared',
            timestamp: new Date().toISOString(),
        })
    } catch (error) {
        console.error('Error clearing cache:', error)
        return NextResponse.json(
            {
                status: 'ERROR',
                error: error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 }
        )
    }
}