import React from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

const KEY = "reports";

export default function ReportManagement() {
  const [title, setTitle] = React.useState("");
  const [type, setType] = React.useState("Fee");
  const [description, setDescription] = React.useState("");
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
    if (!title) {
      alert("Title required");
      return;
    }
    const rec = {
      id: uid(),
      title,
      type,
      description,
      createdAt: new Date().toISOString(),
    };
    persist([...records, rec]);
    setTitle("");
    setType("Fee");
    setDescription("");
  }

  function handleDelete(id) {
    if (!confirm("Delete this report?")) return;
    persist(records.filter((r) => r.id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Report Management</h2>
     
      </div>

      <form
        onSubmit={handleAdd}
        className="grid gap-3 md:grid-cols-2 border border-slate-700 rounded-2xl p-4 bg-slate-900/60"
      >
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Title</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Pending fee report - January"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Type</label>
          <select
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>Fee</option>
            <option>Attendance</option>
            <option>Result</option>
            <option>Admission</option>
            <option>Custom</option>
          </select>
        </div>
        <div className="space-y-1 md:col-span-2">
          <label className="text-xs text-slate-300">Notes / Description</label>
          <textarea
            rows={3}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-500 text-sm font-medium hover:bg-indigo-400"
          >
            Save Report Entry
          </button>
        </div>
      </form>

      <div className="grid gap-3 md:grid-cols-2">
        {records.length === 0 && (
          <p className="text-xs text-slate-500">
            No reports created yet.
          </p>
        )}
        {records.map((r) => (
          <div
            key={r.id}
            className="border border-slate-700 rounded-2xl p-4 bg-slate-900/70 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-sm font-semibold">{r.title}</p>
                  <p className="text-[11px] text-slate-400">{r.type} report</p>
                </div>
                <span className="text-[10px] text-slate-500">
                  {new Date(r.createdAt).toLocaleDateString()}
                </span>
              </div>
              {r.description && (
                <p className="text-xs text-slate-300 whitespace-pre-line">
                  {r.description}
                </p>
              )}
            </div>
            <div className="flex justify-end mt-3">
              <button
                className="text-xs text-red-400 hover:text-red-300"
                onClick={() => handleDelete(r.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
