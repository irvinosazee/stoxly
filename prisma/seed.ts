import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Seeding database...')

    // Create sample investments
    const sampleInvestments = [
        {
            stockSymbol: 'AAPL',
            stockName: 'Apple Inc.',
            buyPrice: 150.50,
            quantity: 10,
        },
        {
            stockSymbol: 'MSFT',
            stockName: 'Microsoft Corporation',
            buyPrice: 380.25,
            quantity: 5,
        },
        {
            stockSymbol: 'GOOGL',
            stockName: 'Alphabet Inc.',
            buyPrice: 2750.80,
            quantity: 2,
        },
    ]

    for (const investment of sampleInvestments) {
        await prisma.investment.create({
            data: investment,
        })
    }

    console.log('Database seeded successfully!')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })