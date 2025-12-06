import React from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

const KEY = "admissions";

export default function AdmissionForm() {
  const [name, setName] = React.useState("");
  const [className, setClassName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState("Pending");
  const [records, setRecords] = React.useState([]);

  React.useEffect(() => {
    setRecords(loadArray(KEY));
  }, []);

  function persist(list) {
    setRecords(list);
    saveArray(KEY, list);
  }

  function handleAdd(e) {
    e.preventDefault();
    if (!name || !className || !phone) {
      alert("Name, class & phone required");
      return;
    }
    const rec = {
      id: uid(),
      name,
      className,
      phone,
      email,
      status,
      createdAt: new Date().toISOString(),
    };
    persist([...records, rec]);
    setName("");
    setClassName("");
    setPhone("");
    setEmail("");
    setStatus("Pending");
  }

  function handleDelete(id) {
    if (!confirm("Delete this application?")) return;
    persist(records.filter((r) => r.id !== id));
  }

  function toggleStatus(id) {
    const updated = records.map((r) =>
      r.id === id
        ? { ...r, status: r.status === "Approved" ? "Pending" : "Approved" }
        : r
    );
    persist(updated);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Admission Form</h2>
       
      </div>

      <form
        onSubmit={handleAdd}
        className="grid gap-3 md:grid-cols-2 border border-slate-700 rounded-2xl p-4 bg-slate-900/60"
      >
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Student Name</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Class Applied For</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Phone</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Email (optional)</label>
          <input
            type="email"
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-500 text-sm font-medium hover:bg-indigo-400"
          >
            Save Application
          </button>
        </div>
      </form>

      <div className="overflow-x-auto border border-slate-700 rounded-2xl">
       <table className="min-w-[650px] text-xs">

          <thead className="bg-slate-900/80">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Class</th>
              <th className="p-2 text-left">Phone</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center p-4 text-slate-500">
                  No applications yet
                </td>
              </tr>
            )}
            {records.map((r) => (
              <tr key={r.id} className="border-t border-slate-800">
                <td className="p-2">{r.name}</td>
                <td className="p-2">{r.className}</td>
                <td className="p-2">{r.phone}</td>
                <td className="p-2">{r.email || "-"}</td>
                <td className="p-2">
                  <button
                    className={`px-2 py-0.5 rounded-full text-[11px] border ${
                      r.status === "Approved"
                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                        : "bg-slate-800 text-slate-200 border-slate-600"
                    }`}
                    onClick={() => toggleStatus(r.id)}
                  >
                    {r.status}
                  </button>
                </td>
                <td className="p-2">
                  <button
                    className="text-red-400 hover:text-red-300"
                    onClick={() => handleDelete(r.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
