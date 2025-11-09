// src/data/schema.ts
import { z } from "zod";

export const employeeSchema = z.object({
  id: z.string().uuid(),
  nationalId: z.string().min(14).max(14),
  name: z.string().min(3, "الاسم مطلوب"),
  personalPhone: z.string(),
  username: z.string(),
  jobTitle: z.string(), // 👈 إضافة "الوظيفة"
  basicSalary: z.number().positive("الراتب يجب أن يكون رقم موجب"),
  commissionRate: z.number().min(0).max(100),
  hireDate: z.date(),
  terminationDate: z.date().optional(), // 👈 إضافة "تاريخ الإيقاف" (اختياري)
  status: z.enum(["active", "inactive"]),
  totalTrips: z.number().default(0),
  totalRevenue: z.number().default(0),
});

export type Employee = z.infer<typeof employeeSchema>;
