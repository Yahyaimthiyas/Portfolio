import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Admin } from '@/models/Schema';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-change-this';

export async function POST(req: Request) {
    try {
        await dbConnect();
        const { username, password } = await req.json();

        // Quick Hack: Create default admin if none exists (First Run Setup)
        const adminCount = await Admin.countDocuments();
        if (adminCount === 0) {
            const hashedPassword = await bcrypt.hash("admin123", 10);
            await Admin.create({ username: "admin", password: hashedPassword });
            console.log("⚠️ Default Admin Created: admin / admin123");
        }

        // 1. Find User
        const admin = await Admin.findOne({ username });
        if (!admin) {
            return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
        }

        // 2. Check Password
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
        }

        // 3. Sign Token
        const token = jwt.sign(
            { id: admin._id, username: admin.username },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        // 4. Store Token in DB (User Request)
        admin.token = token;
        await admin.save();

        return NextResponse.json({ success: true, token });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
    }
}
