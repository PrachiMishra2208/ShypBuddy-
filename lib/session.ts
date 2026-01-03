import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const SESSION_NAME = "shypbuddy_session";
const JWT_SECRET = process.env.JWT_SECRET!;

export async function createSession(userId: number) {
    const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });

    const cookieStore = await cookies(); // ✅ FIX

    cookieStore.set(SESSION_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
    });
}

export async function destroySession() {
    const cookieStore = await cookies(); // ✅ FIX
    cookieStore.delete(SESSION_NAME);
}

export async function getSessionToken() {
    const cookieStore = await cookies(); // ✅ FIX
    return cookieStore.get(SESSION_NAME)?.value;
}
