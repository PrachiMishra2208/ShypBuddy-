import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL_POOLER!,
})

const prisma = new PrismaClient({ adapter })

export default prisma
