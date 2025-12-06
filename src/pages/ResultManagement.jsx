import React from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

const KEY = "results";

export default function ResultManagement() {
  const [studentName, setStudentName] = React.useState("");
  const [studentId, setStudentId] = React.useState("");
  const [className, setClassName] = React.useState("");
  const [term, setTerm] = React.useState("Term 1");
  const [subjectsText, setSubjectsText] = React.useState("");
  const [records, setRecords] = React.useState([]);

  React.useEffect(() => {
    setRecords(loadArray(KEY));
  }, []);

  function persist(list) {
    setRecords(list);
    saveArray(KEY, list);
  }

  function parseSubjects(text) {
    // format: Subject:marks:maxMarks, Subject2:marks:maxMarks
    return text
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((item) => {
        const [name, marks, maxMarks] = item.split(":").map((x) => x.trim());
        return {
          name,
          marks: Number(marks || 0),
          maxMarks: Number(maxMarks || 100),
        };
      });
  }

  function handleAdd(e) {
    e.preventDefault();
    if (!studentName || !studentId || !className || !subjectsText) {
      alert("Please fill all required fields");
      return;
    }
    const subjects = parseSubjects(subjectsText);
    const total = subjects.reduce((sum, s) => sum + s.marks, 0);
    const maxTotal = subjects.reduce((sum, s) => sum + s.maxMarks, 0) || 100;
    const percentage = Math.round((total / maxTotal) * 100);
    let grade = "C";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else grade = "D";

    const rec = {
      id: uid(),
      studentName,
      studentId,
      className,
      term,
      subjects,
      total,
      maxTotal,
      percentage,
      grade,
      createdAt: new Date().toISOString(),
    };
    persist([...records, rec]);
    setStudentName("");
    setStudentId("");
    setClassName("");
    setTerm("Term 1");
    setSubjectsText("");
  }

  function handleDelete(id) {
    if (!confirm("Delete this result?")) return;
    persist(records.filter((r) => r.id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Result & Report Card</h2>
      
      </div>

      <form
        onSubmit={handleAdd}
        className="grid gap-3 md:grid-cols-2 border border-slate-700 rounded-2xl p-4 bg-slate-900/60"
      >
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
          <label className="text-xs text-slate-300">Class</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Term</label>
          <select
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          >
            <option>Term 1</option>
            <option>Term 2</option>
            <option>Final</option>
          </select>
        </div>
        <div className="space-y-1 md:col-span-2">
          <label className="text-xs text-slate-300">
            Subjects (format: Subject:marks:maxMarks, ...)
          </label>
          <textarea
            rows={3}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs"
            value={subjectsText}
            onChange={(e) => setSubjectsText(e.target.value)}
            placeholder="Maths:90:100, Science:85:100, English:80:100"
          />
        </div>
        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-500 text-sm font-medium hover:bg-indigo-400"
          >
            Save Result
          </button>
        </div>
      </form>

      <div className="grid gap-4 lg:grid-cols-2">
        {records.length === 0 && (
          <p className="text-xs text-slate-500">
            No results saved yet. Upar form se ek result add karke dekhiye.
          </p>
        )}
        {records.map((r) => (
          <div
            key={r.id}
            className="border border-slate-700 rounded-2xl p-4 bg-slate-900/70"
          >
            <div className="flex justify-between items-center mb-2">
              <div>
                <p className="text-sm font-semibold">
                  {r.studentName} ({r.studentId})
                </p>
                <p className="text-xs text-slate-400">
                  Class {r.className} • {r.term}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400">Percentage</p>
                <p className="text-xl font-semibold">{r.percentage}%</p>
                <p className="text-xs text-slate-400">Grade {r.grade}</p>
              </div>
            </div>
            <div className="border-t border-slate-800 my-2" />
            <table className="w-full text-[11px]">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-1 text-left">Subject</th>
                  <th className="py-1 text-right">Marks</th>
                </tr>
              </thead>
              <tbody>
                {r.subjects.map((s, i) => (
                  <tr key={i}>
                    <td className="py-0.5">{s.name}</td>
                    <td className="py-0.5 text-right">
                      {s.marks}/{s.maxMarks}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-between items-center mt-3">
              <button
                className="text-xs text-red-400 hover:text-red-300"
                onClick={() => handleDelete(r.id)}
              >
                Delete
              </button>
              <span className="text-[10px] text-slate-500">
                Simple report card view
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
