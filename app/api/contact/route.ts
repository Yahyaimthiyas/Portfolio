import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Message } from '@/models/Schema';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-change-this';

// POST: Public (Submit Message)
export async function POST(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();

        // Generate a unique "Receipt Token" for this message
        const submissionToken = `MSG-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

        const newMessage = await Message.create({ ...body, token: submissionToken });

        return NextResponse.json({ success: true, data: newMessage }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to send message' }, { status: 500 });
    }
}

// GET: Protected (Read Messages)
export async function GET(req: Request) {
    try {
        await dbConnect();

        // 1. Check Auth Header
        const authHeader = req.headers.get('authorization');
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
        }

        const token = authHeader.split(' ')[1];

        // 2. Verify Token
        try {
            jwt.verify(token, JWT_SECRET);
        } catch (err) {
            return NextResponse.json({ success: false, error: 'Invalid Token' }, { status: 403 });
        }

        // 3. Fetch Data
        const messages = await Message.find({}).sort({ createdAt: -1 });

        return NextResponse.json({ success: true, data: messages });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
    }
}
