import mongoose, { Schema, model, models } from 'mongoose';

// --- MESSAGE MODEL ---
const MessageSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    token: { type: String }, // Unique Submission ID
    createdAt: { type: Date, default: Date.now },
    read: { type: Boolean, default: false },
});

export const Message = models.Message || model('Message', MessageSchema);

// --- ADMIN MODEL (For JWT Auth) ---
const AdminSchema = new Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // Hashed
    token: { type: String }, // Storing active session token
});

export const Admin = models.Admin || model('Admin', AdminSchema);
