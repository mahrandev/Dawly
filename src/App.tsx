import { Route, Routes } from "react-router-dom";
import { DashboardLayout } from "./layout/DashboardLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { EmployeesPage } from "./pages/EmployeesPage/Page";

function App() {
  return (
    <Routes>
      {/* كل المسارات هنا تستخدم الهيكل الرئيسي (Layout) */}
      <Route path="/" element={<DashboardLayout />}>

        {/* الصفحة الرئيسية (لوحة القيادة) */}
        <Route index element={<DashboardPage />} /> 

        {/* صفحة الموظفين */}
        <Route path="employees" element={<EmployeesPage />} />

        {/* <Route path="suppliers" element={<SuppliersPage />} /> */}
        {/* ... باقي الصفحات ... */}

        {/* صفحة 404 (اختياري) */}
        <Route path="*" element={<div>صفحة غير موجودة</div>} />
      </Route>

      {/* يمكنك إضافة مسارات لا تستخدم الـ Layout هنا (مثل صفحة تسجيل الدخول) */}
      {/* <Route path="/login" element={<LoginPage />} /> */}
    </Routes>
  );
}

export default App;
