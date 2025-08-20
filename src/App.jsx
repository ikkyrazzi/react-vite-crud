import React from "react";
import { BrowserRouter, Routes, Route, NavLink, Link } from "react-router-dom";
import { useEmployeesStore } from "./features/employees/store";
import EmployeesIndex from "./features/employees/pages/Index";
import EmployeesCreate from "./features/employees/pages/Create";
import EmployeesEdit from "./features/employees/pages/Edit";
import EmployeesShow from "./features/employees/pages/Show";

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-4">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <h1 className="text-2xl md:text-3xl font-bold">Manajemen Karyawan</h1>
          <nav className="flex gap-2 text-sm">
            <NavLink to="/employees" className={({isActive})=>"px-4 py-2 rounded-2xl border "+(isActive?"bg-black text-white":"bg-white")}>Employees</NavLink>
          </nav>
        </header>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [data, setData] = useEmployeesStore();
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>{/* follow Vite base automatically */}
      <Layout>
        <Routes>
          <Route path="/" element={<EmployeesIndex data={data} setData={setData} />} />
          <Route path="/employees" element={<EmployeesIndex data={data} setData={setData} />} />
          <Route path="/employees/create" element={<EmployeesCreate data={data} setData={setData} />} />
          <Route path="/employees/:id" element={<EmployeesShow data={data} setData={setData} />} />
          <Route path="/employees/:id/edit" element={<EmployeesEdit data={data} setData={setData} />} />
          <Route path="*" element={<div className="p-4">Halaman tidak ditemukan. <Link className="underline" to="/employees">Kembali</Link></div>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}