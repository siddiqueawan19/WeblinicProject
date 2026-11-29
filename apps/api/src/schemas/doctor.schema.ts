
import { z } from "zod";

export const doctorQuerySchema = z.object({
  search: z.string().trim().min(1).max(100).optional(),

  specialty: z.string().trim().min(1).max(100).optional(),

  page: z.coerce.number().int().min(1).max(10000).default(1),

  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const doctorParamsSchema = z.object({
  doctorId: z.string().trim().min(1).max(100),
});

export type DoctorQuery = z.infer<typeof doctorQuerySchema>;
