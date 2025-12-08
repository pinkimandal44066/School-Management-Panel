import React from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

const KEY = "feeRecords";

const classOptions = [
  "Nursery", "LKG", "UKG",
  "1st A", "1st B",
  "2nd A", "2nd B",
  "3rd A", "3rd B",
  "4th A", "4th B",
  "5th A", "5th B",
  "6th A", "6th B",
  "7th A", "7th B",
  "8th A", "8th B",
  "9th A",
  "10th A",
  "11th Science",
  "12th Commerce",
];

export default function FeeManagement() {
  const [studentName, setStudentName] = React.useState("");
  const [enrollmentNo, setEnrollmentNo] = React.useState("");
  const [className, setClassName] = React.useState("");
  const [month, setMonth] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [status, setStatus] = React.useState("Paid");
  const [records, setRecords] = React.useState([]);
  const [editingId, setEditingId] = React.useState(null);

  React.useEffect(() => {
    setRecords(loadArray(KEY));
  }, []);

  function persist(list) {
    setRecords(list);
    saveArray(KEY, list);
  }

  function resetForm() {
    setStudentName("");
    setEnrollmentNo("");
    setClassName("");
    setMonth("");
    setAmount("");
    setStatus("Paid");
    setEditingId(null);
  }

  function handleAdd(e) {
    e.preventDefault();

    if (!studentName || !enrollmentNo || !className || !month || !amount) {
      alert("Please fill all fields");
      return;
    }

    if (editingId) {
      const updated = records.map((r) =>
        r.id === editingId
          ? {
              ...r,
              studentName,
              enrollmentNo,
              className,
              month,
              amount: Number(amount),
              status,
            }
          : r
      );
      persist(updated);
      resetForm();
      return;
    }

    const rec = {
      id: uid(),
      studentName,
      enrollmentNo,
      className,
      month,
      amount: Number(amount),
      status,
      createdAt: new Date().toISOString(),
    };

    persist([...records, rec]);
    resetForm();
  }

  function handleDelete(id) {
    if (!confirm("Delete this fee record?")) return;
    persist(records.filter((r) => r.id !== id));
  }

  function handleEdit(record) {
    setEditingId(record.id);
    setStudentName(record.studentName);
    setEnrollmentNo(record.enrollmentNo);
    setClassName(record.className);
    setMonth(record.month);
    setAmount(record.amount);
    setStatus(record.status);
  }

  const inputClass =
    "w-full mt-1 bg-slate-800 text-white border border-slate-600 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-400";

  const totalPending = records
    .filter((r) => r.status === "Pending")
    .reduce((sum, r) => sum + (r.amount || 0), 0);

  return (
    <div className="space-y-6 w-full">

      <h2 className="text-xl font-bold text-white">Fee Management</h2>

      {/* FORM */}
      <form
        onSubmit={handleAdd}
        className="
          grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
          border border-slate-700 rounded-2xl p-5 
          bg-slate-900/80 shadow-xl
        "
      >
        {/* Student Name */}
        <div>
          <label className="text-sm text-slate-300">Student Name</label>
          <input
            className={inputClass}
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter student name"
          />
        </div>

        {/* Enrollment */}
        <div>
          <label className="text-sm text-slate-300">Enrollment No.</label>
          <input
            className={inputClass}
            value={enrollmentNo}
            onChange={(e) => setEnrollmentNo(e.target.value)}
            placeholder="Enter enrollment number"
          />
        </div>

        {/* CLASS DROPDOWN */}
        <div>
          <label className="text-sm text-slate-300">Class</label>
          <select
            className={inputClass}
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          >
            <option value="">Select Class</option>
            {classOptions.map((cls) => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </select>
        </div>

        {/* Month */}
        <div>
          <label className="text-sm text-slate-300">Month</label>
          <select
            className={inputClass}
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          >
            <option value="">Select Month</option>
            {[
              "January","February","March","April","May","June",
              "July","August","September","October","November","December",
            ].map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* AMOUNT */}
        <div>
          <label className="text-sm text-slate-300">Amount (₹)</label>
          <input
            type="number"
            className={`${inputClass} no-spinner`}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
          />
        </div>

        {/* STATUS */}
        <div>
          <label className="text-sm text-slate-300">Payment Status</label>
          <select
            className={inputClass}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="col-span-full flex justify-end">
          <button
            type="submit"
            className="
              px-6 py-2 rounded-xl bg-indigo-600 
              text-sm font-semibold hover:bg-indigo-500 
              shadow-md transition
            "
          >
            {editingId ? "Save Changes" : "Add Fee Record"}
          </button>
        </div>
      </form>

      {/* STATS */}
      <div className="flex justify-between items-center text-xs text-slate-300">
        <span className="px-3 py-1 bg-slate-800 border border-slate-600 rounded-lg">
          Total records: <b>{records.length}</b>
        </span>

        <span className="px-3 py-1 bg-slate-800 border border-slate-600 rounded-lg">
          Total pending:{" "}
          <span className="font-semibold text-amber-300">₹{totalPending}</span>
        </span>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto border border-slate-700 rounded-2xl">
        <table className="min-w-full text-xs">
          <thead className="bg-slate-900/90 text-slate-300">
            <tr>
              <th className="p-2 text-left">Student</th>
              <th className="p-2 text-left">Enrollment</th>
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
                <td colSpan={7} className="text-center p-4 text-slate-500 italic">
                  No records added yet
                </td>
              </tr>
            )}

            {records.map((r) => (
              <tr key={r.id} className="border-t border-slate-800">
                <td className="p-2">{r.studentName}</td>
                <td className="p-2">{r.enrollmentNo}</td>
                <td className="p-2">{r.className}</td>
                <td className="p-2">{r.month}</td>
                <td className="p-2 text-amber-300 font-semibold">₹{r.amount}</td>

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

                {/* ACTION BUTTONS */}
                <td className="p-2 flex space-x-3">
                  <button
                    className="
                      px-3 py-1 rounded-lg text-[11px] font-semibold
                      bg-indigo-600/20 text-indigo-300 border border-indigo-400/40
                      hover:bg-indigo-500 hover:text-white 
                      transition-all duration-200
                    "
                    onClick={() => handleEdit(r)}
                  >
                    Edit
                  </button>

                  <button
                    className="
                      px-3 py-1 rounded-lg text-[11px] font-semibold
                      bg-red-600/20 text-red-300 border border-red-400/40
                      hover:bg-red-600/30 hover:text-white 
                      transition-all duration-200
                    "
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

      {/* REMOVE NUMBER INPUT SPINNER */}
      <style>
        {`
          input[type=number]::-webkit-inner-spin-button,
          input[type=number]::-webkit-outer-spin-button {
            -webkit-appearance: none;
            margin: 0;
          }
          input[type=number] {
            -moz-appearance: textfield;
          }
        `}
      </style>
    </div>
  );
}
