import React from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

const KEY = "feeRecords";

export default function FeeManagement() {
  const [studentName, setStudentName] = React.useState("");
  const [studentId, setStudentId] = React.useState("");
  const [className, setClassName] = React.useState("");
  const [month, setMonth] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [status, setStatus] = React.useState("Paid");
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
    if (!studentName || !studentId || !className || !month || !amount) {
      alert("Please fill all fields");
      return;
    }
    const rec = {
      id: uid(),
      studentName,
      studentId,
      className,
      month,
      amount: Number(amount),
      status,
      createdAt: new Date().toISOString(),
    };
    persist([...records, rec]);
    setStudentName("");
    setStudentId("");
    setClassName("");
    setMonth("");
    setAmount("");
    setStatus("Paid");
  }

  function handleDelete(id) {
    if (!confirm("Delete this fee record?")) return;
    persist(records.filter((r) => r.id !== id));
  }

  const totalPending = records
    .filter((r) => r.status === "Pending")
    .reduce((sum, r) => sum + (r.amount || 0), 0);

  return (
    <div className="space-y-6 w-full">
      <div>
        <h2 className="text-lg font-semibold text-white">Fee Management</h2>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleAdd}
        className="
          grid gap-4 
          sm:grid-cols-2 
          md:grid-cols-3 
          lg:grid-cols-4 
          border border-slate-700 
          rounded-2xl p-4 
          bg-slate-900/60
        "
      >
        {/* Each input block */}
        <div className="space-y-1 col-span-1">
          <label className="text-xs text-slate-300">Student Name</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
        </div>

        <div className="space-y-1 col-span-1">
          <label className="text-xs text-slate-300">Student ID</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />
        </div>

        <div className="space-y-1 col-span-1">
          <label className="text-xs text-slate-300">Class</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder="e.g. 10 A"
          />
        </div>

        <div className="space-y-1 col-span-1">
          <label className="text-xs text-slate-300">Month</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            placeholder="e.g. January"
          />
        </div>

        <div className="space-y-1 col-span-1">
          <label className="text-xs text-slate-300">Amount (₹)</label>
          <input
            type="number"
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="space-y-1 col-span-1">
          <label className="text-xs text-slate-300">Status</label>
          <select
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        {/* Button full width on mobile */}
        <div className="col-span-full flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-500 text-sm font-medium hover:bg-indigo-400"
          >
            Add Fee Record
          </button>
        </div>
      </form>

      {/* Stats */}
      <div className="flex justify-between items-center text-xs text-slate-300 flex-wrap gap-2">
        <span>Total records: {records.length}</span>
        <span>
          Total pending:{" "}
          <span className="font-semibold text-amber-300">₹{totalPending}</span>
        </span>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto border border-slate-700 rounded-2xl w-full">
        <table className="min-w-full text-xs">
          <thead className="bg-slate-900/80">
            <tr>
              <th className="p-2 text-left">Student</th>
              <th className="p-2 text-left">ID</th>
              <th className="p-2 text-left">Class</th>
              <th className="p-2 text-left">Month</th>
              <th className="p-2 text-left">Amount</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {records.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center p-4 text-slate-500">
                  No records yet
                </td>
              </tr>
            )}

            {records.map((r) => (
              <tr key={r.id} className="border-t border-slate-800">
                <td className="p-2">{r.studentName}</td>
                <td className="p-2">{r.studentId}</td>
                <td className="p-2">{r.className}</td>
                <td className="p-2">{r.month}</td>
                <td className="p-2">₹{r.amount}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] ${
                      r.status === "Paid"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/50"
                        : "bg-amber-500/20 text-amber-200 border border-amber-500/50"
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
