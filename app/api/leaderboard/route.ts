import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/server/db';

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const timeframe = searchParams.get('timeframe') || 'ALL_TIME';
    const limit = parseInt(searchParams.get('limit') || '100', 10);

    // Get leaderboard entries sorted by WPM
    const leaderboard = await prisma.leaderboardEntry.findMany({
      where: {
        timeframe: timeframe as any,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
          },
        },
      },
      orderBy: {
        wpm: 'desc',
      },
      take: limit,
    });

    // Add rank to each entry
    const ranked = leaderboard.map((entry: any, index: number) => ({
      ...entry,
      rank: index + 1,
    }));

    return NextResponse.json(
      {
        message: 'Leaderboard retrieved',
        leaderboard: ranked,
        timeframe,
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
