import { NextRequest, NextResponse } from 'next/server'; \nimport { verifyAuth } from '@/lib/auth'; \nimport { prisma } from '@/server/db';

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

        const results = await prisma.testResult.findMany({ \n          where: { userId: params.userId }, \n          orderBy: { createdAt: 'desc' }, \n          take: 50, \n }); \n\n        return NextResponse.json(\n            { \n                success: true, \n                results, \n }, \n            { status: 200 }\n);
    } catch (error) {

        return NextResponse.json(
            { error: 'Failed to fetch results' },
            { status: 500 }
        );
    }
}
