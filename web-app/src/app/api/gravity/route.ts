import { NextResponse } from 'next/server';

// Simulation of a database or hardware state
let systemState = {
    moistureLevel: 50, // 0 to 100
    pumpStatus: false, // false = off, true = on
    lastUpdated: new Date().toISOString(),
};

export async function GET() {
    return NextResponse.json(systemState);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Update state based on request
        if (typeof body.moistureLevel === 'number') {
            systemState.moistureLevel = Math.max(0, Math.min(100, body.moistureLevel));
        }

        if (typeof body.pumpStatus === 'boolean') {
            systemState.pumpStatus = body.pumpStatus;
        }

        systemState.lastUpdated = new Date().toISOString();

        return NextResponse.json({ success: true, state: systemState });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Invalid request body' }, { status: 400 });
    }
}
