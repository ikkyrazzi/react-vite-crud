import React, { useEffect, useState } from "react";
import { Save, X, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const uid = () => Math.random().toString(36).slice(2, 10);

export default function EmployeeForm({ initial, onSubmit, withDependents = false }) {
  const [header, setHeader] = useState({ ...initial });
  const [deps, setDeps] = useState(initial.dependents || []);

  useEffect(() => {
    setHeader({ ...initial });
    setDeps(initial.dependents || []);
  }, [initial]);

  function addDep() { setDeps(prev => [...prev, { id: uid(), name: "", relation: "Lainnya", birthDate: "", covered: false }]); }
  function rmDep(id) { setDeps(prev => prev.filter(d => d.id !== id)); }
  function upDep(id, patch) { setDeps(prev => prev.map(d => d.id === id ? { ...d, ...patch } : d)); }

  function submit() {
    const nik = header.nik?.trim();
    const name = header.name?.trim();
    const email = header.email?.trim();
    if (!nik || !name || !email) { alert("NIK, Nama, Email wajib diisi"); return; }

    const cleanDeps = (withDependents ? deps : [])
      .map(d => ({ ...d, name: d.name.trim() }))
      .filter(d => d.name);

    const payload = {
      id: header.id ?? uid(),
      nik, name, email,
      phone: header.phone?.trim(),
      department: header.department?.trim() || "",
      position: header.position?.trim() || "",
      startDate: header.startDate || new Date().toISOString().slice(0,10),
      status: header.status || "active",
      address: header.address?.trim(),
      dependents: cleanDeps,
    };
    onSubmit(payload);
  }

  return (
    <div className="space-y-4">
      {/* Header fields */}
      <div className="grid md:grid-cols-4 gap-3">
        <div>
          <label className="text-sm text-gray-600">NIK</label>
          <input value={header.nik || ""} onChange={e=>setHeader({...header, nik:e.target.value})} className="w-full mt-1 px-3 py-2 rounded-xl border"/>
        </div>
        <div className="md:col-span-2">
          <label className="text-sm text-gray-600">Nama</label>
          <input value={header.name || ""} onChange={e=>setHeader({...header, name:e.target.value})} className="w-full mt-1 px-3 py-2 rounded-xl border"/>
        </div>
        <div>
          <label className="text-sm text-gray-600">Tanggal Masuk</label>
          <input type="date" value={header.startDate || ""} onChange={e=>setHeader({...header, startDate:e.target.value})} className="w-full mt-1 px-3 py-2 rounded-xl border"/>
        </div>
        <div>
          <label className="text-sm text-gray-600">Email</label>
          <input value={header.email || ""} onChange={e=>setHeader({...header, email:e.target.value})} className="w-full mt-1 px-3 py-2 rounded-xl border"/>
        </div>
        <div>
          <label className="text-sm text-gray-600">No HP</label>
          <input value={header.phone || ""} onChange={e=>setHeader({...header, phone:e.target.value})} className="w-full mt-1 px-3 py-2 rounded-xl border"/>
        </div>
        <div>
          <label className="text-sm text-gray-600">Departemen</label>
          <input value={header.department || ""} onChange={e=>setHeader({...header, department:e.target.value})} className="w-full mt-1 px-3 py-2 rounded-xl border"/>
        </div>
        <div>
          <label className="text-sm text-gray-600">Jabatan</label>
          <input value={header.position || ""} onChange={e=>setHeader({...header, position:e.target.value})} className="w-full mt-1 px-3 py-2 rounded-xl border"/>
        </div>
        <div>
          <label className="text-sm text-gray-600">Status</label>
          <select value={header.status || "active"} onChange={e=>setHeader({...header, status: e.target.value})} className="w-full mt-1 px-3 py-2 rounded-xl border">
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div className="md:col-span-3">
          <label className="text-sm text-gray-600">Alamat</label>
          <input value={header.address || ""} onChange={e=>setHeader({...header, address:e.target.value})} className="w-full mt-1 px-3 py-2 rounded-xl border"/>
        </div>
      </div>

      {withDependents && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="font-semibold">Tanggungan</div>
            <button onClick={addDep} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border"><Plus className="w-4 h-4"/>Tambah</button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-600">
                  <th className="p-2">Nama</th>
                  <th className="p-2 w-44">Hubungan</th>
                  <th className="p-2 w-40">Tanggal Lahir</th>
                  <th className="p-2 w-28">Ditanggung</th>
                  <th className="p-2 w-16">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {deps.map(d => (
                  <tr key={d.id} className="border-t">
                    <td className="p-2"><input value={d.name} onChange={e=>upDep(d.id, { name: e.target.value })} className="w-full px-3 py-2 rounded-xl border" placeholder="Nama"/></td>
                    <td className="p-2">
                      <select value={d.relation} onChange={e=>upDep(d.id, { relation: e.target.value })} className="w-full px-3 py-2 rounded-xl border">
                        <option value="Suami/Istri">Suami/Istri</option>
                        <option value="Anak">Anak</option>
                        <option value="Orang Tua">Orang Tua</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </td>
                    <td className="p-2"><input type="date" value={d.birthDate} onChange={e=>upDep(d.id, { birthDate: e.target.value })} className="w-full px-3 py-2 rounded-xl border"/></td>
                    <td className="p-2"><input type="checkbox" checked={d.covered} onChange={e=>upDep(d.id, { covered: e.target.checked })}/></td>
                    <td className="p-2 text-right"><button onClick={()=>rmDep(d.id)} className="px-2 py-1 rounded-lg border text-red-600"><Trash2 className="w-4 h-4"/></button></td>
                  </tr>
                ))}
                {deps.length===0 && <tr><td colSpan={5} className="p-4 text-center text-gray-500">Belum ada tanggungan</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="mt-2 flex gap-2">
        <button onClick={submit} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black text-white hover:opacity-90"><Save className="w-4 h-4"/>Simpan</button>
        <Link to="/employees" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border"><X className="w-4 h-4"/>Batal</Link>
      </div>
    </div>
  );
}
