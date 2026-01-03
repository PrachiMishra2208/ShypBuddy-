import { z } from "zod";

export const pickupAddressSchema = z.object({
    tag: z
        .string()
        .min(2, "Tag is required"),
    address: z
        .string()
        .min(5, "Address is required"),
    city: z
        .string()
        .min(2, "City is required"),
    state: z
        .string()
        .min(2, "State is required"),
    pincode: z
        .string()
        .regex(/^\d{6}$/, "Pincode must be 6 digits"),
    phone: z
        .string()
        .regex(/^\d{10}$/, "Phone number must be 10 digits"),
    country: z.string().optional(),

});
