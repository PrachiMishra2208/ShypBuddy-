import { z } from "zod";

/* ---------------- ORDER ITEM ---------------- */

export const orderItemSchema = z.object({
    productId: z.string().uuid(),
    quantity: z
        .number()
        .int()
        .positive("Quantity must be greater than 0"),
    price: z
        .number()
        .positive("Price must be greater than 0"),
});

/* ---------------- PACKAGE DETAILS ---------------- */

export const packageDetailsSchema = z.object({
    weight: z.number().positive(),
    length: z.number().positive(),
    breadth: z.number().positive(),
    height: z.number().positive(),
});

/* ---------------- CREATE ORDER ---------------- */

export const createOrderSchema = z.object({
    pickupAddressId: z.string().uuid(),

    buyerName: z.string().min(2),
    buyerPhone: z
        .string()
        .regex(/^\d{10}$/, "Invalid phone number"),
    buyerAltPhone: z
        .string()
        .regex(/^\d{10}$/, "Invalid phone number")
        .optional(),
    buyerEmail: z
        .string()
        .email()
        .optional(),

    address: z.string().min(5),
    city: z.string().min(2),
    state: z.string().min(2),
    pincode: z
        .string()
        .regex(/^\d{6}$/, "Invalid pincode"),

    paymentMethod: z.enum(["PREPAID", "COD"]),

    items: z
        .array(orderItemSchema)
        .min(1, "At least one product is required"),

    packageInfo: packageDetailsSchema,
});
