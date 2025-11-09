// src/data/dummy-data.ts
import type { Employee } from "./schema";
import { v4 as uuidv4 } from "uuid";

export const DUMMY_EMPLOYEES: Employee[] = [
  {
    id: uuidv4(),
    nationalId: "29001011500123",
    name: "أحمد محمود علي",
    personalPhone: "01001234567",
    username: "ahmed.ali",
    jobTitle: "مدير تشغيل", // 👈 تمت الإضافة
    basicSalary: 5000,
    commissionRate: 5,
    hireDate: new Date("2024-01-15"),
    terminationDate: undefined, // 👈 تمت الإضافة
    status: "active",
    totalTrips: 12,
    totalRevenue: 15000,
  },
  {
    id: uuidv4(),
    nationalId: "29205101500456",
    name: "فاطمة الزهراء",
    personalPhone: "01227654321",
    username: "fatima.zahraa",
    jobTitle: "محاسب أول", // 👈 تمت الإضافة
    basicSalary: 8000,
    commissionRate: 2,
    hireDate: new Date("2023-03-01"),
    terminationDate: undefined, // 👈 تمت الإضافة
    status: "active",
    totalTrips: 45,
    totalRevenue: 62000,
  },
  {
    id: uuidv4(),
    nationalId: "29507071500789",
    name: "محمد إبراهيم",
    personalPhone: "01119876543",
    username: "mohamed.ibrahim",
    jobTitle: "سائق", // 👈 تمت الإضافة
    basicSalary: 4500,
    commissionRate: 7,
    hireDate: new Date("2024-05-20"),
    terminationDate: new Date("2025-01-01"), // 👈 تمت الإضافة (للموظف غير النشط)
    status: "inactive",
    totalTrips: 3,
    totalRevenue: 4500,
  },
];
