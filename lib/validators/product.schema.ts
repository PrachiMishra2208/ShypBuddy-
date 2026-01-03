import { z } from "zod";

export const productSchema = z.object({
    name: z
        .string()
        .min(2, "Product name is required"),
    category: z
        .string()
        .optional(),
    price: z
        .number()
        .positive("Price must be greater than 0"),
});
