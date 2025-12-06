import React from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

const KEY = "classModules";

export default function ClassModuleSet() {
  const [className, setClassName] = React.useState("");
  const [section, setSection] = React.useState("");
  const [subjects, setSubjects] = React.useState("");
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
    if (!className || !section) {
      alert("Class & section required");
      return;
    }
    const rec = {
      id: uid(),
      className,
      section,
      subjects,
    };
    persist([...records, rec]);
    setClassName("");
    setSection("");
    setSubjects("");
  }

  function handleDelete(id) {
    if (!confirm("Delete class config?")) return;
    persist(records.filter((r) => r.id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Class Module Set</h2>
      
      </div>

      <form
        onSubmit={handleAdd}
        className="grid gap-3 md:grid-cols-3 border border-slate-700 rounded-2xl p-4 bg-slate-900/60"
      >
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Class</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder="e.g. 10"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Section</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            placeholder="e.g. A"
          />
        </div>
        <div className="space-y-1 md:col-span-3">
          <label className="text-xs text-slate-300">Subjects (comma separated)</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={subjects}
            onChange={(e) => setSubjects(e.target.value)}
            placeholder="Maths, Science, English..."
          />
        </div>
        <div className="md:col-span-3 flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-500 text-sm font-medium hover:bg-indigo-400"
          >
            Save Class
          </button>
        </div>
      </form>

      <div className="overflow-x-auto border border-slate-700 rounded-2xl">
        <table className="min-w-full text-xs">
          <thead className="bg-slate-900/80">
            <tr>
              <th className="p-2 text-left">Class</th>
              <th className="p-2 text-left">Section</th>
              <th className="p-2 text-left">Subjects</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center p-4 text-slate-500">
                  No class modules defined
                </td>
              </tr>
            )}
            {records.map((r) => (
              <tr key={r.id} className="border-t border-slate-800">
                <td className="p-2">{r.className}</td>
                <td className="p-2">{r.section}</td>
                <td className="p-2">{r.subjects}</td>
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
