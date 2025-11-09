// src/components/layout/DashboardLayout.tsx
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";

export function DashboardLayout() {
  return (
    <div className="flex h-screen bg-white">
      {/* منطقة المحتوى المتغير */}
      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>

      {/* القائمة الجانبية (ثابتة) */}
      <Sidebar />
    </div>
  );
}
