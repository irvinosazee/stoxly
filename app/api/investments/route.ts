import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/investments - Get all investments
export async function GET() {
    try {
        const investments = await prisma.investment.findMany({
            orderBy: {
                investedAt: 'desc'
            }
        })
        return NextResponse.json(investments)
    } catch (error) {
        console.error('Error fetching investments:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

// POST /api/investments - Create a new investment
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { stockSymbol, stockName, buyPrice, quantity } = body

        // Validate required fields
        if (!stockSymbol || !stockName || buyPrice === undefined || quantity === undefined) {
            return NextResponse.json(
                { error: 'Missing required fields: stockSymbol, stockName, buyPrice, quantity' },
                { status: 400 }
            )
        }

        // Validate numeric values
        const numericBuyPrice = parseFloat(buyPrice)
        const numericQuantity = parseFloat(quantity)

        if (isNaN(numericBuyPrice) || isNaN(numericQuantity) || numericBuyPrice <= 0 || numericQuantity <= 0) {
            return NextResponse.json(
                { error: 'Buy price and quantity must be positive numbers' },
                { status: 400 }
            )
        }

        const investment = await prisma.investment.create({
            data: {
                stockSymbol,
                stockName,
                buyPrice: numericBuyPrice,
                quantity: numericQuantity,
            },
        })

        return NextResponse.json(investment, { status: 201 })
    } catch (error) {
        console.error('Error creating investment:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}