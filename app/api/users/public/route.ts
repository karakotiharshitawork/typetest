import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/server/db';

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const username = searchParams.get('username');

    if (!username) {
      return NextResponse.json(
        { error: 'Username is required' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        displayName: true,
        avatar: true,
        bio: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Get user stats
    const testResults = await prisma.testResult.findMany({
      where: { userId: user.id },
    });

    const leaderboardEntry = await prisma.leaderboardEntry.findUnique({
      where: {
        userId_timeframe: {
          userId: user.id,
          timeframe: 'ALL_TIME',
        },
      },
    });

    const stats = {
      totalTests: testResults.length,
      bestWpm: testResults.length > 0 ? Math.max(...testResults.map((r: any) => r.wpm)) : 0,
      averageWpm: testResults.length > 0 ?
        Math.round(testResults.reduce((sum: number, r: any) => sum + r.wpm, 0) / testResults.length * 100) / 100 : 0,
      averageAccuracy: testResults.length > 0 ?
        Math.round(testResults.reduce((sum: number, r: any) => sum + r.accuracy, 0) / testResults.length * 100) / 100 : 0,
      rank: leaderboardEntry?.rank || 0,
    };

    return NextResponse.json(
      {
        user,
        stats,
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
