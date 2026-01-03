import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { successResponse, errorResponse } from "@/lib/api-response";

const signupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const parsed = signupSchema.safeParse(body);

        if (!parsed.success) {
            return errorResponse({
                statusCode: 400,
                message: "Validation failed",
            });
        }

        const { email, password } = parsed.data;

        const hashedPassword = await bcrypt.hash(password, 10);

        await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
            },
        });

        return successResponse({
            statusCode: 201,
            message: "Signup successful",
        });
    } catch (error) {
        console.error("Signup error:", error);
        return errorResponse({ message: "Signup failed" });
    }
}
