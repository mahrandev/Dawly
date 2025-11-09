// src/pages/employees/page.tsx
"use client";

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

// 1. استيراد البيانات والأعمدة
import { DUMMY_EMPLOYEES } from "@/data/dummy-data";
import { columns } from "./columns";

export function EmployeesPage() {
  // 2. إعداد الجدول
  // هذا هو الـ Hook الأساسي الذي يدير حالة الجدول بالكامل
  const table = useReactTable({
    data: DUMMY_EMPLOYEES, // البيانات
    columns: columns, // الأعمدة التي عرفناها
    getCoreRowModel: getCoreRowModel(), // الـ Hook الأساسي للجدول
  });

  return (
    <div className="w-full">
      {/* 3. الهيدر (Header) والزر */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">
          إدارة الموظفين ({DUMMY_EMPLOYEES.length})
        </h1>
        <Button>+ إضافة موظف</Button>
      </div>

      {/* 4. بناء الجدول */}
      <div className="rounded-md border">
        <Table>
          {/* 4.1. عرض رأس الجدول (Header) */}
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>

          {/* 4.2. عرض جسم الجدول (Body) */}
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  لا يوجد موظفين.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
