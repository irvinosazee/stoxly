import { PrismaClient } from '@prisma/client'
import { SAMPLE_INVESTMENTS } from '../lib/constants'

const prisma = new PrismaClient()

async function main() {
    console.log('Seeding database...')

    // Clear existing investments
    await prisma.investment.deleteMany({})
    console.log('Cleared existing investments')

    // Create sample investments using our constants
    for (const investment of SAMPLE_INVESTMENTS) {
        await prisma.investment.create({
            data: investment,
        })
    }

    console.log(`Created ${SAMPLE_INVESTMENTS.length} sample investments`)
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