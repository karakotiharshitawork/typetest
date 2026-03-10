import "server-only";

import { prisma } from "./db";

export async function createTypingTest(data: any) {
  return prisma.typingTest.create({
    data,
  });
}

export async function getTestResults(userId: string) {
  return prisma.testResult.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getLeaderboard(timeframe = 'ALL_TIME', limit = 100) {
  return prisma.leaderboardEntry.findMany({
    where: { timeframe: timeframe as any },
    include: { user: true },
    orderBy: { wpm: 'desc' },
    take: limit,
  });
}

export async function getUserAchievements(userId: string) {
  return prisma.achievement.findMany({
    where: { userId },
  });
}

export async function unlockAchievement(userId: string, name: string, description: string) {
  return prisma.achievement.upsert({
    where: {
      userId_name: {
        userId,
        name,
      },
    },
    update: {},
    create: {
      userId,
      name,
      description,
    },
  });
}
