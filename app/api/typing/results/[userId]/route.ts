import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/auth';

export async function GET(
    req: NextRequest,
    { params }: { params: { userId: string } }
) {
    try {
        const authHeader = req.headers.get('authorization');

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const token = authHeader.slice(7);
        const decoded = await verifyAuth(token);

        if (!decoded || decoded.userId !== params.userId) {
            return NextResponse.json(
                { error: 'Forbidden' },
                { status: 403 }
            );
        }

        // Mock typing results (in production, fetch from database)
        const mockResults = [
            {
                id: '1',
                userId: params.userId,
                wpm: 95,
                accuracy: 97.5,
                duration: 60,
                timestamp: new Date(Date.now() - 86400000).toISOString(),
            },
            {
                id: '2',
                userId: params.userId,
                wpm: 88,
                accuracy: 96.2,
                duration: 60,
                timestamp: new Date(Date.now() - 172800000).toISOString(),
            },
            {
                id: '3',
                userId: params.userId,
                wpm: 102,
                accuracy: 98.1,
                duration: 60,
                timestamp: new Date(Date.now() - 259200000).toISOString(),
            },
        ];

        // In production, query from database:
        // const results = await prisma.typingResult.findMany({
        //   where: { userId: params.userId },
        //   orderBy: { createdAt: 'desc' },
        //   take: 50,
        // });

        return NextResponse.json(
            {
                success: true,
                results: mockResults,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error('Get results error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch results' },
            { status: 500 }
        );
    }
}
