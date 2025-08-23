import { PrismaClient } from "@/prisma/client";

const prisma = new PrismaClient()

export const getLatestFight = async () => {
  return await prisma.fight.findFirst({
    orderBy: { createdAt: 'desc' },
  })
}

export const createFight = async (data: { issue: string }) => {
  return await prisma.fight.create({
    data,
  })
}

export const setLastFightAsFinished = async () => {
  const lastFight = await getLatestFight()
  return await prisma.fight.update({
    where: { id: lastFight?.id },
    data: { ongoing: false },
  })
}