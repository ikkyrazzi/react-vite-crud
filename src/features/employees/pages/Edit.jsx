import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";

export default function EmployeesEdit({ data, setData }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const current = data.find(e => e.id === id);
  if (!current) return <div className="p-4">Data tidak ditemukan. <Link className="underline" to="/employees">Kembali</Link></div>;

  function onSubmit(emp) {
    setData(prev => prev.map(e => e.id === emp.id ? emp : e));
    navigate(`/employees/${emp.id}`);
  }

  return (
    <div className="bg-white rounded-2xl border shadow p-4 space-y-4">
      <div className="flex items-center justify-between"><h3 className="font-semibold text-lg">Edit Karyawan + Detail</h3><Link to={`/employees/${current.id}`} className="text-sm underline">Batal</Link></div>
      <EmployeeForm initial={{ ...current }} onSubmit={onSubmit} withDependents={true} />
    </div>
  );
}