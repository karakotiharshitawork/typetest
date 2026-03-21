const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {


  // Create test users
  const user1 = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      email: 'alice@example.com',
      username: 'alice_types',
      password: await bcrypt.hash('password123', 10),
      displayName: 'Alice Johnson',
      bio: 'Professional typist and speed enthusiast',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: {
      email: 'bob@example.com',
      username: 'bob_fast',
      password: await bcrypt.hash('password123', 10),
      displayName: 'Bob Smith',
      bio: 'Learning to type faster',
    },
  });

  const user3 = await prisma.user.upsert({
    where: { email: 'charlie@example.com' },
    update: {},
    create: {
      email: 'charlie@example.com',
      username: 'charlie_speed',
      password: await bcrypt.hash('password123', 10),
      displayName: 'Charlie Davis',
      bio: 'Typing competition enthusiast',
    },
  });



  // Create typing tests
  const test1 = await prisma.typingTest.create({
    data: {
      title: 'Quick Brown Fox',
      content: 'The quick brown fox jumps over the lazy dog. This pangram contains every letter of the English alphabet at least once.',
      difficulty: 'EASY',
    },
  });

  const test2 = await prisma.typingTest.create({
    data: {
      title: 'Technology and Innovation',
      content: 'Technology has revolutionized the way we communicate and work. From smartphones to cloud computing, digital innovation continues to shape our daily lives.',
      difficulty: 'MEDIUM',
    },
  });



  // Create test results
  const result1 = await prisma.testResult.create({
    data: {
      userId: user1.id,
      testId: test1.id,
      wpm: 145.5,
      accuracy: 98.5,
      duration: 60,
      totalKeystrokes: 580,
      correctKeystrokes: 571,
      errors: 9,
      rawText: 'The quick brown fox...',
    },
  });

  const result2 = await prisma.testResult.create({
    data: {
      userId: user2.id,
      testId: test2.id,
      wpm: 92.3,
      accuracy: 94.2,
      duration: 60,
      totalKeystrokes: 462,
      correctKeystrokes: 435,
      errors: 27,
      rawText: 'Technology has revolutionized...',
    },
  });

  const result3 = await prisma.testResult.create({
    data: {
      userId: user3.id,
      testId: test1.id,
      wpm: 156.7,
      accuracy: 99.1,
      duration: 60,
      totalKeystrokes: 627,
      correctKeystrokes: 622,
      errors: 5,
      rawText: 'The quick brown fox...',
    },
  });



  // Create leaderboard entries
  await prisma.leaderboardEntry.upsert({
    where: {
      userId_timeframe: {
        userId: user1.id,
        timeframe: 'ALL_TIME',
      },
    },
    update: {},
    create: {
      userId: user1.id,
      wpm: 145.5,
      accuracy: 98.5,
      bestWpm: 145.5,
      averageWpm: 145.5,
      testCount: 1,
      rank: 2,
      timeframe: 'ALL_TIME',
    },
  });

  await prisma.leaderboardEntry.upsert({
    where: {
      userId_timeframe: {
        userId: user2.id,
        timeframe: 'ALL_TIME',
      },
    },
    update: {},
    create: {
      userId: user2.id,
      wpm: 92.3,
      accuracy: 94.2,
      bestWpm: 92.3,
      averageWpm: 92.3,
      testCount: 1,
      rank: 3,
      timeframe: 'ALL_TIME',
    },
  });

  await prisma.leaderboardEntry.upsert({
    where: {
      userId_timeframe: {
        userId: user3.id,
        timeframe: 'ALL_TIME',
      },
    },
    update: {},
    create: {
      userId: user3.id,
      wpm: 156.7,
      accuracy: 99.1,
      bestWpm: 156.7,
      averageWpm: 156.7,
      testCount: 1,
      rank: 1,
      timeframe: 'ALL_TIME',
    },
  });



  // Create achievements (global ones)
  const speedDemon = await prisma.achievement.upsert({
    where: { name: 'Speed Demon' },
    update: {},
    create: {
      name: 'Speed Demon',
      description: 'Achieved 100+ WPM',
      icon: '⚡',
      condition: 'wpm_100',
      rarity: 'RARE'
    }
  });

  const perfectAcc = await prisma.achievement.upsert({
    where: { name: 'Perfect Accuracy' },
    update: {},
    create: {
      name: 'Perfect Accuracy',
      description: 'Achieved 99%+ accuracy',
      icon: '🎯',
      condition: 'accuracy_99',
      rarity: 'EPIC'
    }
  });

  // Assign to users via UserAchievement
  await prisma.userAchievement.create({
    data: {
      userId: user1.id,
      achievementId: speedDemon.id
    }
  });

  await prisma.userAchievement.create({
    data: {
      userId: user3.id,
      achievementId: perfectAcc.id
    }
  });




}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {

    await prisma.$disconnect();
    process.exit(1);
  });
