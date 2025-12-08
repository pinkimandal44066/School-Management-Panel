import React from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

const KEY = "attendanceRecords";

export default function Attendance() {
  const [date, setDate] = React.useState(() =>
    new Date().toISOString().slice(0, 10)
  );

  const classOptions = [
    "Nursery",
    "LKG",
    "UKG",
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

  const [className, setClassName] = React.useState("");

  const [students, setStudents] = React.useState([]);

  const [newStudentName, setNewStudentName] = React.useState("");
  const [newStudentId, setNewStudentId] = React.useState("");
  const [newStatus, setNewStatus] = React.useState("Present");

  const [records, setRecords] = React.useState([]);
  const [editingId, setEditingId] = React.useState(null);

  React.useEffect(() => {
    setRecords(loadArray(KEY));
  }, []);

  function persist(list) {
    setRecords(list);
    saveArray(KEY, list);
  }

  // Add student inside class
  function handleAddStudent(e) {
    e.preventDefault();
    if (!newStudentName || !newStudentId)
      return alert("Please enter student name & ID");

    const newStudent = {
      id: uid(),
      name: newStudentName,
      roll: newStudentId,
      status: newStatus,
    };

    setStudents((prev) => [...prev, newStudent]);
    setNewStudentName("");
    setNewStudentId("");
    setNewStatus("Present");
  }

  function handleRemoveStudent(id) {
    setStudents(students.filter((s) => s.id !== id));
  }

  function handleChangeStatus(id, value) {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: value } : s))
    );
  }

  function handleSaveAttendance() {
    if (!date || !className) return alert("Select date and class");
    if (students.length === 0)
      return alert("Add at least one student to mark attendance");

    if (editingId) {
      // UPDATE
      const updated = records.map((r) =>
        r.id === editingId
          ? { ...r, date, className, students }
          : r
      );
      persist(updated);
      setEditingId(null);
      setStudents([]);
      alert("Attendance Updated Successfully");
      return;
    }

    // NEW SAVE
    const rec = {
      id: uid(),
      date,
      className,
      students,
    };
    persist([...records, rec]);
    setStudents([]);
    alert("Attendance Saved Successfully");
  }

  function handleEditRecord(record) {
    setEditingId(record.id);
    setDate(record.date);
    setClassName(record.className);
    setStudents(record.students);
  }

  function handleDeleteRecord(id) {
    if (!confirm("Delete record?")) return;
    persist(records.filter((r) => r.id !== id));
  }

  // Summary
  const total = students.length;
  const present = students.filter((s) => s.status === "Present").length;
  const absent = students.filter((s) => s.status === "Absent").length;
  const leave = students.filter((s) => s.status === "Leave").length;

  const inputClass =
    "w-full mt-1 bg-slate-900 text-white border border-slate-700 rounded-xl px-3 py-2 text-sm";

  const buttonEdit = `
    px-3 py-1 rounded-lg text-[11px] font-semibold
    bg-indigo-600/20 text-indigo-300 border border-indigo-400/40
    hover:bg-indigo-500 hover:text-white hover:border-indigo-300
  `;

  const buttonDelete = `
    px-3 py-1 rounded-lg text-[11px] font-semibold
    bg-red-600/20 text-red-300 border border-red-400/40
    hover:bg-red-500 hover:text-white hover:border-red-300
  `;

  return (
    <div className="space-y-6 w-full">

      <h2 className="text-xl font-bold text-white">Attendance</h2>

      {/* TOP FORM */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border border-slate-700 rounded-2xl p-4 bg-slate-900/70">

        <div>
          <label className="text-xs text-slate-300">Date</label>
     <input
  type="date"
  className="
    w-full mt-1 
    bg-white text-black 
    border border-slate-500 
    rounded-xl px-3 py-2 text-sm 
    focus:ring-2 focus:ring-indigo-500 
    focus:border-indigo-400
  "
  value={date}
  onChange={(e) => setDate(e.target.value)}
/>

        </div>

        {/* CLASS DROPDOWN */}
        <div>
          <label className="text-xs text-slate-300">Class</label>
          <select
            className={inputClass}
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          >
            <option value="">Select Class</option>
            {classOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* STUDENT COUNT + STUDENT LIST */}
      <div className="border border-slate-700 rounded-2xl p-4 bg-slate-900/70">
        <h3 className="text-sm font-semibold text-white">
          Total Students: {total}
        </h3>

        <ul className="text-xs text-slate-300 mt-2 space-y-1">
          {students.map((s) => (
            <li key={s.id}>• {s.name} ({s.roll})</li>
          ))}
          {students.length === 0 && (
            <p className="text-slate-500 text-xs">No students added yet</p>
          )}
        </ul>
      </div>

      {/* ADD STUDENT FORM */}
      <form
        onSubmit={handleAddStudent}
        className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border border-slate-700 rounded-2xl p-4 bg-slate-900/70"
      >
        <div>
          <label className="text-xs text-slate-300">Student Name</label>
          <input
            className={inputClass}
            value={newStudentName}
            onChange={(e) => setNewStudentName(e.target.value)}
            placeholder="Enter student name"
          />
        </div>

        <div>
          <label className="text-xs text-slate-300">Enrollment No. / Roll No</label>
          <input
            className={inputClass}
            value={newStudentId}
            onChange={(e) => setNewStudentId(e.target.value)}
            placeholder="Enter roll no"
          />
        </div>

        <div>
          <label className="text-xs text-slate-300">Status</label>
          <select
            className={inputClass}
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Leave">Leave</option>
          </select>
        </div>

        <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm hover:bg-indigo-500 mt-6">
          Add to List
        </button>
      </form>

      {/* SUMMARY */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 text-xs">
        <div className="text-center bg-slate-800 rounded-xl p-3 text-white">
          Total: {total}
        </div>
        <div className="text-center bg-green-800/40 rounded-xl p-3 text-green-300">
          Present: {present}
        </div>
        <div className="text-center bg-red-800/40 rounded-xl p-3 text-red-300">
          Absent: {absent}
        </div>
        <div className="text-center bg-yellow-800/40 rounded-xl p-3 text-yellow-200">
          Leave: {leave}
        </div>
      </div>

      {/* STUDENTS TABLE */}
      <div className="border border-slate-700 rounded-2xl overflow-x-auto">
        <table className="min-w-full text-xs">
          <thead className="bg-slate-900 text-slate-300">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Roll</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-t border-slate-700">
                <td className="p-2">{s.name}</td>
                <td className="p-2">{s.roll}</td>
                <td className="p-2">
                  <select
                    className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px]"
                    value={s.status}
                    onChange={(e) => handleChangeStatus(s.id, e.target.value)}
                  >
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Leave">Leave</option>
                  </select>
                </td>
                <td className="p-2">
                  <button
                    className={buttonDelete}
                    onClick={() => handleRemoveStudent(s.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SAVE BUTTON */}
      <div className="flex justify-end">
        <button
          onClick={handleSaveAttendance}
          className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-sm hover:bg-indigo-500"
        >
          {editingId ? "Save Changes" : "Save Attendance"}
        </button>
      </div>

      {/* PREVIOUS ATTENDANCE RECORDS */}
      <div className="border border-slate-700 rounded-2xl overflow-x-auto">
        {/* <table className="min-w-full text-xs"> */}
        <table className="min-w-max w-full table-auto text-xs">

          <thead className="bg-slate-900 text-slate-300">
            <tr>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Class</th>
              <th className="p-2 text-left">Total</th>
              <th className="p-2 text-left">Present</th>
              <th className="p-2 text-left">Absent</th>
              <th className="p-2 text-left">Leave</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {records.map((r) => {
              const total = r.students.length;
              const present = r.students.filter((s) => s.status === "Present").length;
              const absent = r.students.filter((s) => s.status === "Absent").length;
              const leave = r.students.filter((s) => s.status === "Leave").length;

              return (
                <tr key={r.id} className="border-t border-slate-700">
                  <td className="p-2">{r.date}</td>
                  <td className="p-2">{r.className}</td>
                  <td className="p-2">{total}</td>
                  <td className="p-2 text-green-300">{present}</td>
                  <td className="p-2 text-red-300">{absent}</td>
                  <td className="p-2 text-yellow-300">{leave}</td>

                 <td className="p-2">
  <div className="flex items-center gap-2 whitespace-nowrap">
    <button className={buttonEdit}>Edit</button>
    <button className={buttonDelete}>Delete</button>
  </div>
</td>

                </tr>
              );
            })}

            {records.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center p-4 text-slate-500">
                  No attendance records yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
