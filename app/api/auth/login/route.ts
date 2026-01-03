import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { successResponse, errorResponse } from "@/lib/api-response";
import { createSession } from "@/lib/session";

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const parsed = loginSchema.safeParse(body);

        if (!parsed.success) {
            return errorResponse({
                statusCode: 400,
                message: "Validation failed",
            });
        }

        const { email, password } = parsed.data;

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return errorResponse({
                statusCode: 401,
                message: "Invalid credentials",
            });
        }

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            return errorResponse({
                statusCode: 401,
                message: "Invalid credentials",
            });
        }

        // ✅ SESSION COOKIE
        await createSession(user.id);

        return successResponse({
            message: "Login successful",
        });
    } catch (error) {
        console.error("Login error:", error);
        return errorResponse({ message: "Internal server error" });
    }
}
