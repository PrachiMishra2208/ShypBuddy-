import { ZodError } from "zod";

export function formatZodError(error: ZodError) {
    const formatted: Record<string, string> = {};

    error.issues.forEach((err) => {
        if (err.path[0]) {
            formatted[String(err.path[0])] = err.message;
        }
    });

    return formatted;
}
