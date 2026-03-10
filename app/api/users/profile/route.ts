import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { prisma } from '@/server/db';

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

    // Get user profile
    const userProfile = await prisma.user.findUnique({
      where: { id: user.userId },
      select: {
        id: true,
        email: true,
        username: true,
        displayName: true,
        avatar: true,
        bio: true,
        createdAt: true,
      },
    });

    if (!userProfile) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Get user stats
    const testResults = await prisma.testResult.findMany({
      where: { userId: user.userId },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });

    const allResults = await prisma.testResult.findMany({
      where: { userId: user.userId },
    });

    const stats = {
      totalTests: allResults.length,
      bestWpm: allResults.length > 0 ? Math.max(...allResults.map((r: any) => r.wpm)) : 0,
      averageWpm: allResults.length > 0 ? 
        Math.round(allResults.reduce((sum: number, r: any) => sum + r.wpm, 0) / allResults.length * 100) / 100 : 0,
      averageAccuracy: allResults.length > 0 ?
        Math.round(allResults.reduce((sum: number, r: any) => sum + r.accuracy, 0) / allResults.length * 100) / 100 : 0,
      totalTypedCharacters: allResults.reduce((sum: number, r: any) => sum + r.totalKeystrokes, 0),
    };

    return NextResponse.json(
      {
        user: userProfile,
        stats,
        recentTests: testResults,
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

export async function PUT(req: NextRequest) {
  try {
    const user = await getUser(req);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { displayName, bio, avatar } = body;

    const updatedUser = await prisma.user.update({
      where: { id: user.userId },
      data: {
        ...(displayName && { displayName }),
        ...(bio && { bio }),
        ...(avatar && { avatar }),
      },
    });

    return NextResponse.json(
      {
        message: 'Profile updated',
        user: updatedUser,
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
