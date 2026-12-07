import { z } from "zod"
import { services } from "@/content/services"
import { budgetRanges } from "@/content/company"

export const serviceOptions = [
  ...services.map((s) => s.title),
  "Something else",
] as const

/** Shared by the browser form and the server action, so both enforce the same rules. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Please keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .pipe(z.email("Please enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .max(30, "Please keep the phone number under 30 characters.")
    .refine(
      (v) => v === "" || /^[+()\d\s.-]{6,}$/.test(v),
      "Please enter a valid phone number, or leave it empty.",
    ),
  company: z
    .string()
    .trim()
    .max(120, "Please keep the company name under 120 characters."),
  service: z.enum(serviceOptions, {
    error: "Please choose the service you need.",
  }),
  budget: z.enum(budgetRanges, { error: "Please choose a budget range." }),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more, at least 20 characters.")
    .max(4000, "Please keep the message under 4,000 characters."),
  // Honeypot: hidden from people, often filled in by bots.
  website: z.string().max(0).optional().or(z.literal("")),
})

export type ContactInput = z.infer<typeof contactSchema>

export type ContactResult =
  | { ok: true }
  | {
      ok: false
      error: string
      fieldErrors?: Partial<Record<keyof ContactInput, string>>
    }
