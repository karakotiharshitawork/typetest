import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { prisma } from '@/server/db';
import { testResultSchema } from '@/lib/utils/validation';
import { generateRandomParagraph } from '@/lib/typing-engine';

const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'secret');

async function getUser(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return null;
  }

  try {
    const token = authHeader.slice(7);
    const verified = await jwtVerify(token, secret);
    return verified.payload as { userId: string };
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  try {
    const user = await getUser(req);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const randomText = generateRandomParagraph();
    return NextResponse.json(
      {
        message: 'Test text generated',
        text: randomText,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getUser(req);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const validated = testResultSchema.parse(body);

    // Create test result
    const testResult = await prisma.testResult.create({
      data: {
        userId: user.userId,
        wpm: validated.wpm,
        accuracy: validated.accuracy,
        duration: validated.duration,
        totalKeystrokes: validated.totalKeystrokes,
        correctKeystrokes: validated.correctKeystrokes,
        errors: validated.errors,
        rawText: validated.rawText,
        testId: validated.testId,
        mistakeDetails: {},
      },
    });

    // Update leaderboard entries
    const allResults = await prisma.testResult.findMany({
      where: { userId: user.userId },
    });

    const bestWpm = Math.max(...allResults.map((r: any) => r.wpm));
    const avgWpm = allResults.reduce((sum: number, r: any) => sum + r.wpm, 0) / allResults.length;

    // Update or create leaderboard entry
    await prisma.leaderboardEntry.upsert({
      where: {
        userId_timeframe: {
          userId: user.userId,
          timeframe: 'ALL_TIME',
        },
      },
      update: {
        wpm: testResult.wpm,
        accuracy: testResult.accuracy,
        bestWpm,
        averageWpm: avgWpm,
        testCount: allResults.length,
      },
      create: {
        userId: user.userId,
        wpm: testResult.wpm,
        accuracy: testResult.accuracy,
        bestWpm,
        averageWpm: avgWpm,
        testCount: allResults.length,
        rank: 1,
        timeframe: 'ALL_TIME',
      },
    });

    return NextResponse.json(
      {
        message: 'Test result saved',
        testResult,
      },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid input data' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
