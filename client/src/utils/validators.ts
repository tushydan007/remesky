import { z } from "zod";

export const bookingSchema = z
  .object({
    client_name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(200, "Name must be less than 200 characters"),
    client_email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    client_phone: z
      .string()
      .min(1, "Phone number is required")
      .regex(
        /^\+?1?\d{9,15}$/,
        "Enter a valid phone number (e.g., +2348012345678)",
      ),
    event_type: z.enum(
      [
        "wedding",
        "birthday",
        "corporate",
        "rally",
        "concert",
        "funeral",
        "graduation",
        "baby_shower",
        "house_party",
        "club_event",
        "festival",
        "charity",
        "other",
      ],
      { required_error: "Please select an event type" },
    ),
    event_date: z.string().min(1, "Event date is required"),
    event_end_date: z.string().optional(),
    event_time: z.string().optional(),
    event_location: z
      .string()
      .min(3, "Location must be at least 3 characters")
      .max(500, "Location must be less than 500 characters"),
    event_description: z
      .string()
      .max(2000, "Description must be less than 2000 characters")
      .optional(),
    expected_guests: z
      .union([z.string(), z.number()])
      .optional()
      .transform((val) => {
        if (val === "" || val === undefined) return undefined;
        const num = typeof val === "string" ? parseInt(val, 10) : val;
        return isNaN(num) ? undefined : num;
      }),
    budget: z.string().max(100).optional(),
  })
  .refine(
    (data) => {
      if (data.event_end_date && data.event_date) {
        return new Date(data.event_end_date) >= new Date(data.event_date);
      }
      return true;
    },
    {
      message: "End date must be on or after the start date",
      path: ["event_end_date"],
    },
  );

export type BookingFormData = z.infer<typeof bookingSchema>;

export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  subject: z
    .string()
    .min(3, "Subject must be at least 3 characters")
    .max(200, "Subject must be less than 200 characters"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be less than 2000 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
