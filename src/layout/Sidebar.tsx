// src/components/layout/Sidebar.tsx
import { NavLink } from "react-router-dom";

// أيقونات وهمية مؤقتاً
const DashboardIcon = () => <span>🏠</span>;
const EmployeeIcon = () => <span>👥</span>;
const SupplierIcon = () => <span>🚚</span>;

export function Sidebar() {
  return (
    <aside className="w-64 bg-gray-50 border-l border-gray-200 p-6">
      <h1 className="text-2xl font-bold text-blue-600 mb-8">
        نظام إدارة <br /> للسياحة
      </h1>
      <nav className="flex flex-col gap-2">
        <NavItem to="/" icon={<DashboardIcon />} label="لوحة القيادة" />
        <NavItem to="/employees" icon={<EmployeeIcon />} label="الموظفون" />
        <NavItem to="/suppliers" icon={<SupplierIcon />} label="الموردين" />
        {/* أضف باقي العناصر هنا (العملاء، الرحلات...) */}
      </nav>
    </aside>
  );
}

// مكون مساعد لإنشاء روابط القائمة
function NavItem({
  to,
  icon,
  label,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <NavLink
      to={to}
      end // 'end' مهمة للرابط الرئيسي "/"
      className={({ isActive }) =>
        `flex items-center gap-3 p-3 rounded-lg font-medium ${
          isActive
            ? "bg-blue-100 text-blue-700"
            : "text-gray-600 hover:bg-gray-100"
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}
