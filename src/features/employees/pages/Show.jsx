import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Edit, Trash2, UserRound } from "lucide-react";

function Row({ label, children }) {
  return (
    <div className="grid grid-cols-3 gap-2 py-1">
      <div className="text-gray-500">{label}</div>
      <div className="col-span-2 font-medium">{children}</div>
    </div>
  );
}

export default function EmployeesShow({ data, setData }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const e = data.find(x => x.id === id);
  if (!e) return <div className="p-4">Data tidak ditemukan. <Link className="underline" to="/employees">Kembali</Link></div>;

  function remove() {
    if (!confirm("Hapus karyawan ini?")) return;
    setData(prev => prev.filter(x => x.id !== e.id));
    navigate("/employees");
  }

  return (
    <div className="bg-white rounded-2xl border shadow p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2"><UserRound className="w-5 h-5"/><h3 className="font-semibold text-lg">Detail Karyawan</h3></div>
        <div className="flex gap-2">
          <Link to={`/employees/${e.id}/edit`} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border"><Edit className="w-4 h-4"/>Edit</Link>
          <button onClick={remove} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-red-600"><Trash2 className="w-4 h-4"/>Hapus</button>
          <Link to="/employees" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border">Kembali</Link>
        </div>
      </div>

      <div className="mt-4 grid md:grid-cols-2 gap-6">
        <div>
          <Row label="Nama">{e.name}</Row>
          <Row label="NIK">{e.nik}</Row>
          <Row label="Email">{e.email}</Row>
          <Row label="No HP">{e.phone || "-"}</Row>
          <Row label="Departemen">{e.department}</Row>
          <Row label="Jabatan">{e.position}</Row>
          <Row label="Tanggal Masuk">{e.startDate}</Row>
          <Row label="Status"><span className={"px-2 py-1 rounded-full text-xs "+(e.status==="active"?"bg-emerald-100 text-emerald-700":"bg-gray-200 text-gray-700")}>{e.status}</span></Row>
          <Row label="Alamat">{e.address || "-"}</Row>
        </div>
        <div>
          <div className="font-semibold mb-2">Tanggungan ({e.dependents.length})</div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-600">
                  <th className="p-2">Nama</th>
                  <th className="p-2">Hubungan</th>
                  <th className="p-2">Tanggal Lahir</th>
                  <th className="p-2">Ditanggung</th>
                </tr>
              </thead>
              <tbody>
                {e.dependents.length>0 ? e.dependents.map(d => (
                  <tr key={d.id} className="border-t">
                    <td className="p-2">{d.name}</td>
                    <td className="p-2">{d.relation}</td>
                    <td className="p-2">{d.birthDate || "-"}</td>
                    <td className="p-2">{d.covered ? "Ya" : "Tidak"}</td>
                  </tr>
                )) : (
                  <tr><td colSpan={4} className="p-4 text-center text-gray-500">Tidak ada tanggungan</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
