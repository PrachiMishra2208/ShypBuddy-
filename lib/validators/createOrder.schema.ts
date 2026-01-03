import { z } from "zod";

export const buyerSchema = z.object({
    name: z.string().min(1, "Buyer name required"),
    phone: z.string().min(10, "Valid phone required"),
    altPhone: z.string().optional(),
    email: z.string().email().optional(),
});

export const buyerAddressSchema = z.object({
    address: z.string().min(5),
    pincode: z.string().length(6),
    city: z.string().min(2),
    state: z.string().min(2),
    country: z.string().min(2),
});

export const productSchema = z.object({
    name: z.string().min(1),
    category: z.string().min(1),
    quantity: z.number().min(1),
    unitPrice: z.number().min(1),
});

export const packageSchema = z.object({
    weight: z.number().min(0.5),
    length: z.number().min(1),
    breadth: z.number().min(1),
    height: z.number().min(1),
});
