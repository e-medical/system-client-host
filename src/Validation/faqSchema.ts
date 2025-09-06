// src/validation/faqSchema.ts
import { z } from "zod";

export const faqSchema = z.object({
    question: z.string().min(10, "Question must be at least 10 characters").max(100, "Question cannot exceed 100 characters"),
    answer: z.string().min(10, "Answer must be at least 10 characters").max(100, "Answer cannot exceed 100 characters"),
    activeStatus: z.boolean(),
});
