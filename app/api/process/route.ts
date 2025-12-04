import { NextRequest, NextResponse } from 'next/server';
import { processVoiceCommand } from '@/lib/llm';

// Force dynamic rendering to avoid build-time execution
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { command } = body;

        if (!command || typeof command !== 'string') {
            return NextResponse.json(
                { error: 'Invalid command' },
                { status: 400 }
            );
        }

        const response = await processVoiceCommand(command);

        if (response.error) {
            return NextResponse.json(
                { error: response.error },
                { status: 500 }
            );
        }

        return NextResponse.json({ result: response.content });
    } catch (error) {
        console.error('API error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
