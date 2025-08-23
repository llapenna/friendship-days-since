import { PrismaClient } from "@/prisma/client";

const prisma = new PrismaClient()

async function main() {
  await prisma.fight.create({
    data: {
      issue: 'Misunderstandings',
      ongoing: false,
      createdAt: new Date('2025-08-20'),
      updatedAt: new Date('2025-08-20'),
    },
  })
  console.log('Fight created')
}
main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })