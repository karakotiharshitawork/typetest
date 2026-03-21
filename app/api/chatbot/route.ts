import { NextRequest, NextResponse } from 'next/server';

interface ConversationMessage {
    role: 'user' | 'assistant';
    content: string;
}

interface ChatRequest {
    message: string;
    conversationHistory: ConversationMessage[];
}

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export async function POST(req: NextRequest) {
    try {
        if (!OPENAI_API_KEY) {
            return NextResponse.json(
                { error: 'OpenAI API key not configured' },
                { status: 500 }
            );
        }

        const body: ChatRequest = await req.json();
        const { message, conversationHistory } = body;

        if (!message || !message.trim()) {
            return NextResponse.json(
                { error: 'Message is required' },
                { status: 400 }
            );
        }

        // Build messages array with system prompt and conversation history
        const messages = [
            {
                role: 'system' as const,
                content: `You are TypenTest Assistant, a helpful and friendly bot for the TypenTest typing speed test and practice platform. 
You help users with:
- Questions about typing tests and how to use the platform
- Tips for improving typing speed and accuracy
- Keyboard layouts and touch typing techniques
- Features like leaderboards, analytics, and practice modes
- General support and guidance

Be concise, helpful, and encourage users to practice on the platform. Always be friendly and supportive.`,
            },
            ...conversationHistory,
            {
                role: 'user' as const,
                content: message,
            },
        ];

        const response = await fetch(OPENAI_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${OPENAI_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages,
                max_tokens: 500,
                temperature: 0.7,
            }),
        });

        if (!response.ok) {
            const errorData = await response.text();
            console.error('OpenAI API error:', errorData);
            return NextResponse.json(
                { error: 'Failed to get response from AI service' },
                { status: response.status }
            );
        }

        const data = await response.json();
        const aiResponse = data.choices[0]?.message?.content?.trim();

        if (!aiResponse) {
            return NextResponse.json(
                { error: 'No response from AI service' },
                { status: 500 }
            );
        }

        return NextResponse.json({ response: aiResponse });
    } catch (error) {
        console.error('Chatbot error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
