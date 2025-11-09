// src/pages/employees/columns.tsx
"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Employee } from "@/data/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react"; // 👈 استيراد أيقونة "..."

export const columns: ColumnDef<Employee>[] = [
  // --- الأعمدة الرئيسية (المختصرة) ---
  {
    accessorKey: "name",
    header: "الاسم",
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("name")}</div>
    ),
  },
  {
    accessorKey: "jobTitle",
    header: "الوظيفة",
  },
  {
    accessorKey: "hireDate",
    header: "تاريخ التوظيف",
    cell: ({ row }) => {
      const date = new Date(row.getValue("hireDate"));
      const formatted = date.toLocaleDateString("ar-EG");
      return <div>{formatted}</div>;
    },
  },
  {
    accessorKey: "totalTrips",
    header: "الرحلات",
  },
  {
    accessorKey: "status",
    header: "الحالة",
    cell: ({ row }) => {
      const status = row.getValue("status");
      if (status === "active") {
        return <Badge variant="default">نشط</Badge>;
      }
      return <Badge variant="destructive">غير نشط</Badge>;
    },
  },

  // --- عمود الإجراءات (الجديد) ---
  {
    id: "actions",
    header: "الإجراءات",
    cell: ({ row }) => {
      const employee = row.original; // "employee" هو بيانات الصف بالكامل

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">فتح القائمة</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {" "}
            {/* "start" ليناسب RTL */}
            <DropdownMenuLabel>الإجراءات</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(employee.nationalId)}
            >
              نسخ الكود الوظيفي
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {/* هذه هي الخطوات القادمة */}
            <DropdownMenuItem>عرض التفاصيل</DropdownMenuItem>
            <DropdownMenuItem>تعديل الموظف</DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">
              حذف الموظف
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
