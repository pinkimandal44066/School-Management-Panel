import React from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

export default function Attendance() {
  const [date, setDate] = React.useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [className, setClassName] = React.useState("");
  const [studentName, setStudentName] = React.useState("");
  const [studentId, setStudentId] = React.useState("");
  const [status, setStatus] = React.useState("Present");
  const [records, setRecords] = React.useState([]);

  React.useEffect(() => {
    setRecords(loadArray("attendanceRecords"));
  }, []);

  function persist(list) {
    setRecords(list);
    saveArray("attendanceRecords", list);
  }

  function handleAdd(e) {
    e.preventDefault();
    if (!date || !className || !studentName || !studentId) {
      alert("Please fill all fields");
      return;
    }
    const rec = {
      id: uid(),
      date,
      className,
      studentName,
      studentId,
      status,
    };
    persist([...records, rec]);
    setStudentName("");
    setStudentId("");
    setStatus("Present");
  }

  function handleDelete(id) {
    if (!confirm("Delete this record?")) return;
    persist(records.filter((r) => r.id !== id));
  }

  return (
<div className="w-full max-w-full overflow-x-hidden">


      {/* Heading */}
      <div>
        <h2 className="text-lg font-semibold text-white">Attendance</h2>
      
      </div>

      {/* FORM FIXED */}
      <form
        onSubmit={handleAdd}
        className="
       grid gap-4
grid-cols-1
sm:grid-cols-2
md:grid-cols-3
lg:grid-cols-4

          border border-slate-700 
          rounded-2xl p-4 
          bg-slate-900/60 
          w-full max-w-full
        "
      >
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Date</label>
          <input
            type="date"
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-slate-300">Class</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-slate-300">Student Name</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-slate-300">Student ID</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-slate-300">Status</label>
          <select
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Leave">Leave</option>
          </select>
        </div>

        <div className="col-span-full flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-500 text-sm font-medium hover:bg-indigo-400"
          >
            Add Attendance
          </button>
        </div>
      </form>

      {/* TABLE FIX — prevents screen movement */}
      <div className="overflow-x-auto w-full max-w-full border border-slate-700 rounded-2xl">
        <table className="w-full text-xs">
          <thead className="bg-slate-900/80">
            <tr>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Class</th>
              <th className="p-2 text-left">Student</th>
              <th className="p-2 text-left">ID</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {records.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center p-4 text-slate-500">
                  No attendance records
                </td>
              </tr>
            )}

            {records.map((r) => (
              <tr key={r.id} className="border-t border-slate-800">
                <td className="p-2">{r.date}</td>
                <td className="p-2">{r.className}</td>
                <td className="p-2">{r.studentName}</td>
                <td className="p-2">{r.studentId}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded-full text-[11px] ${
                      r.status === "Present"
                        ? "bg-green-500/20 text-green-300"
                        : r.status === "Absent"
                        ? "bg-red-500/20 text-red-300"
                        : "bg-yellow-500/20 text-yellow-200"
                    }`}
                  >
                    {r.status}
                  </span>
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
