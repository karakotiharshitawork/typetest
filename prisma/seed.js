const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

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

  console.log('Created users:', { user1, user2, user3 });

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

  console.log('Created tests:', { test1, test2 });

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

  console.log('Created test results:', { result1, result2, result3 });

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

  console.log('Created leaderboard entries');

  // Create achievements
  await prisma.achievement.create({
    data: {
      userId: user1.id,
      name: 'Speed Demon',
      description: 'Achieved 100+ WPM',
    },
  });

  await prisma.achievement.create({
    data: {
      userId: user3.id,
      name: 'Perfect Accuracy',
      description: 'Achieved 99%+ accuracy',
    },
  });

  console.log('Created achievements');
  console.log('Seeding complete!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
