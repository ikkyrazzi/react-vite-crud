import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Users, Search, Plus, Edit, Trash2, Eye } from "lucide-react";

export default function EmployeesIndex({ data, setData }) {
  const [query, setQuery] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let r = data.filter(e => !q || e.name.toLowerCase().includes(q) || e.nik.toLowerCase().includes(q) || e.email.toLowerCase().includes(q) || e.department.toLowerCase().includes(q) || e.position.toLowerCase().includes(q));
    r = r.sort((a,b)=> sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));
    return r;
  }, [data, query, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  useEffect(()=>{ if(page>totalPages) setPage(totalPages); },[page,totalPages]);
  const paged = filtered.slice((page-1)*pageSize, page*pageSize);

  function remove(id) {
    if (!confirm("Hapus karyawan ini?")) return;
    setData(prev => prev.filter(e => e.id !== id));
  }

  return (
    <div className="bg-white rounded-2xl border shadow p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center gap-2"><Users className="w-5 h-5"/><h3 className="font-semibold text-lg">Karyawan</h3></div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <input value={query} onChange={e=>{setQuery(e.target.value); setPage(1);}} placeholder="Cari nama/NIK/email/dept" className="pl-9 pr-3 py-2 rounded-xl border"/>
          </div>
          <button onClick={()=>setSortAsc(s=>!s)} className="px-3 py-2 rounded-xl border">Sort: {sortAsc?"A→Z":"Z→A"}</button>
          <Link to="/employees/create" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-black text-white"><Plus className="w-4 h-4"/>Create</Link>
        </div>
      </div>

      <div className="overflow-x-auto mt-3">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600">
              <th className="p-2">Nama</th>
              <th className="p-2">NIK</th>
              <th className="p-2">Dept • Jabatan</th>
              <th className="p-2">Email • HP</th>
              <th className="p-2">Status</th>
              <th className="p-2 w-40">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paged.map(e=> (
              <tr key={e.id} className="border-t">
                <td className="p-2 font-medium">{e.name}</td>
                <td className="p-2">{e.nik}</td>
                <td className="p-2 text-gray-700">{e.department} • {e.position}</td>
                <td className="p-2 text-gray-600">{e.email}<br/><span className="text-xs">{e.phone}</span></td>
                <td className="p-2"><span className={"px-2 py-1 rounded-full text-xs "+(e.status==="active"?"bg-emerald-100 text-emerald-700":"bg-gray-200 text-gray-700")}>{e.status}</span></td>
                <td className="p-2">
                  <div className="flex gap-2">
                    <button onClick={()=>navigate(`/employees/${e.id}`)} className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border"><Eye className="w-4 h-4"/>Show</button>
                    <Link to={`/employees/${e.id}/edit`} className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border"><Edit className="w-4 h-4"/>Edit</Link>
                    <button onClick={()=>remove(e.id)} className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-red-600"><Trash2 className="w-4 h-4"/>Hapus</button>
                  </div>
                </td>
              </tr>
            ))}
            {paged.length===0 && <tr><td colSpan={6} className="p-4 text-center text-gray-500">Tidak ada data</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-3 text-sm">
        <span>Halaman {page} dari {totalPages}</span>
        <div className="flex gap-2">
          <button disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))} className="px-3 py-1 rounded-lg border disabled:opacity-50">Prev</button>
          <button disabled={page===totalPages} onClick={()=>setPage(p=>Math.min(totalPages,p+1))} className="px-3 py-1 rounded-lg border disabled:opacity-50">Next</button>
        </div>
      </div>
    </div>
  );
}
