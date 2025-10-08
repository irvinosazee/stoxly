import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// DELETE /api/investments/[id] - Delete an investment
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: idParam } = await params
        const id = parseInt(idParam)

        console.log(`DELETE request received for investment ID: ${idParam}`)

        if (isNaN(id)) {
            console.error(`Invalid ID provided: ${idParam}`)
            return NextResponse.json(
                { error: 'Invalid investment ID' },
                { status: 400 }
            )
        }

        // Check if investment exists before trying to delete
        const existingInvestment = await prisma.investment.findUnique({
            where: { id }
        })

        if (!existingInvestment) {
            console.error(`Investment with ID ${id} not found`)
            return NextResponse.json(
                { error: 'Investment not found' },
                { status: 404 }
            )
        }

        await prisma.investment.delete({
            where: { id }
        })

        console.log(`Successfully deleted investment ID: ${id}`)
        return NextResponse.json({ success: true, message: 'Investment deleted successfully' })
    } catch (error) {
        console.error('Error deleting investment:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}