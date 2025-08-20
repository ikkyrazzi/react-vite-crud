import React from "react";
import { Link, useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";

export default function EmployeesCreate({ data, setData }) {
  const navigate = useNavigate();
  const initial = { nik: "", name: "", email: "", phone: "", department: "", position: "", startDate: new Date().toISOString().slice(0,10), status: "active", address: "" };
  function onSubmit(emp) {
    if (data.some(e => e.nik.toLowerCase() === emp.nik.toLowerCase())) {
      if (!confirm("NIK sudah ada. Simpan duplikat?")) return;
    }
    setData(prev => [emp, ...prev]);
    navigate(`/employees/${emp.id}`);
  }
  return (
    <div className="bg-white rounded-2xl border shadow p-4 space-y-4">
      <div className="flex items-center justify-between"><h3 className="font-semibold text-lg">Create Karyawan</h3><Link to="/employees" className="text-sm underline">Kembali</Link></div>
      <EmployeeForm initial={{...initial, dependents: []}} onSubmit={onSubmit} withDependents={false} />
    </div>
  );
}