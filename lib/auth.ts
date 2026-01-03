import jwt, { JwtPayload } from "jsonwebtoken";
import prisma from "@/lib/prisma";
import { getSessionToken } from "@/lib/session";

const JWT_SECRET = process.env.JWT_SECRET!;

type SessionPayload = JwtPayload & {
    userId: number;
};

export async function getCurrentUser() {
    const token = await getSessionToken();
    if (!token) return null;

    try {
        const payload = jwt.verify(token, JWT_SECRET) as SessionPayload;

        return await prisma.user.findUnique({
            where: { id: payload.userId },
        });
    } catch {
        return null;
    }
}
