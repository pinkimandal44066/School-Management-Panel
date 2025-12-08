import React from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

const RESULT_KEY = "results";

// FIXED CLASS LIST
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

// SUBJECT LIST WITH PRACTICAL SUPPORT
const SUBJECT_OPTIONS = [
  { name: "English", hasPractical: false },
  { name: "Hindi", hasPractical: false },
  { name: "Maths", hasPractical: false },
  { name: "EVS", hasPractical: false },
  { name: "Science", hasPractical: true },
  { name: "SST", hasPractical: false },
  { name: "Computer", hasPractical: true },
  { name: "Physics", hasPractical: true },
  { name: "Chemistry", hasPractical: true },
  { name: "Biology", hasPractical: true },
  { name: "Computer Science", hasPractical: true },
  { name: "Physical Education", hasPractical: true },
];

// MARKS DROPDOWNS
const THEORY_MARKS_OPTIONS = Array.from({ length: 21 }, (_, i) => i * 5);
const PRACTICAL_MARKS_OPTIONS = Array.from({ length: 11 }, (_, i) => i * 5);

// GRADE CALCULATION
const gradeCalc = (p) =>
  p >= 90 ? "A+" : p >= 80 ? "A" : p >= 70 ? "B" : p >= 60 ? "C" : "D";

export default function ResultManagement() {
  const [records, setRecords] = React.useState([]);

  // EDITING STATE
  const [editingId, setEditingId] = React.useState(null);

  // FORM STATES
  const [studentName, setStudentName] = React.useState("");
  const [className, setClassName] = React.useState("");
  const [enrollmentNo, setEnrollmentNo] = React.useState("");

  const [subjects, setSubjects] = React.useState([
    { id: uid(), subjectName: "", theory: "", practical: "", hasPractical: false }
  ]);

  React.useEffect(() => {
    setRecords(loadArray(RESULT_KEY));
  }, []);

  function persist(list) {
    setRecords(list);
    saveArray(RESULT_KEY, list);
  }

  const input =
    "w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none";

  // ADD SUBJECT
  function addSubjectRow() {
    setSubjects((prev) => [
      ...prev,
      { id: uid(), subjectName: "", theory: "", practical: "", hasPractical: false },
    ]);
  }

  // REMOVE SUBJECT
  function removeSubjectRow(id) {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  }

  // UPDATE ROW FIELDS
  function updateSubjectField(id, field, value) {
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;

        if (field === "subjectName") {
          const opt = SUBJECT_OPTIONS.find((o) => o.name === value);
          return {
            ...s,
            subjectName: value,
            hasPractical: opt?.hasPractical || false,
            practical: opt?.hasPractical ? s.practical : "",
          };
        }

        return { ...s, [field]: value };
      })
    );
  }

  // SAVE OR UPDATE RESULT
  function handleSave(e) {
    e.preventDefault();

    if (!studentName || !className) {
      alert("Student Name और Class दोनों जरूरी हैं।");
      return;
    }

    const validSubs = subjects.filter((s) => s.subjectName.trim());
    if (validSubs.length === 0) {
      alert("कम से कम 1 subject add करो।");
      return;
    }

    let total = 0;
    const maxTotal = validSubs.length * 100;

    const finalSubs = validSubs.map((s) => {
      const t = Number(s.theory || 0);
      const p = s.hasPractical ? Number(s.practical || 0) : 0;
      const sum = t + p;
      total += sum;
      return {
        name: s.subjectName,
        theory: t,
        practical: s.hasPractical ? p : "-",
        total: sum,
      };
    });

    const percentage = Math.round((total / maxTotal) * 100);

    const finalRecord = {
      id: editingId || uid(),
      studentName,
      className,
      enrollmentNo,
      total,
      maxTotal,
      percentage,
      grade: gradeCalc(percentage),
      subjects: finalSubs,
      createdAt: new Date().toISOString(),
    };

    if (editingId) {
      // UPDATE
      const updated = records.map((r) =>
        r.id === editingId ? finalRecord : r
      );
      persist(updated);
    } else {
      // ADD
      persist([...records, finalRecord]);
    }

    resetForm();
  }

  // EDIT HANDLER
  function handleEdit(record) {
    setEditingId(record.id);
    setStudentName(record.studentName);
    setClassName(record.className);
    setEnrollmentNo(record.enrollmentNo);

    setSubjects(
      record.subjects.map((s) => ({
        id: uid(),
        subjectName: s.name,
        theory: s.theory,
        practical: s.practical === "-" ? "" : s.practical,
        hasPractical:
          SUBJECT_OPTIONS.find((o) => o.name === s.name)?.hasPractical || false,
      }))
    );
  }

  // DELETE
  function handleDelete(id) {
    if (!confirm("Delete this result?")) return;
    persist(records.filter((r) => r.id !== id));
  }

  // RESET FORM
  function resetForm() {
    setEditingId(null);
    setStudentName("");
    setClassName("");
    setEnrollmentNo("");
    setSubjects([
      {
        id: uid(),
        subjectName: "",
        theory: "",
        practical: "",
        hasPractical: false,
      },
    ]);
  }

  return (
    <div className="space-y-6 w-full max-w-full overflow-x-hidden">

      <h2 className="text-xl font-bold text-white">Result Management</h2>

      {/* FORM CARD */}
      <form
        onSubmit={handleSave}
        className="border border-slate-700 rounded-2xl p-5 bg-slate-900/70 space-y-6"
      >
        {/* TOP ROW: STUDENT → CLASS → ENROLL */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div>
            <label className="text-xs text-slate-300">Student Name</label>
            <input
              className={input}
              placeholder="Enter student name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs text-slate-300">Class</label>
            <select
              className={input}
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            >
              <option value="">Select Class</option>
              {classOptions.map((cls) => (
                <option key={cls}>{cls}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-300">Enrollment No.</label>
            <input
              className={input}
              placeholder="Optional"
              value={enrollmentNo}
              onChange={(e) => setEnrollmentNo(e.target.value)}
            />
          </div>
        </div>

        {/* SUBJECT AREA */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold text-white">Subjects</h3>

            <button
              type="button"
              onClick={addSubjectRow}
              className="px-4 py-1.5 bg-indigo-600 text-white text-xs rounded-xl hover:bg-indigo-500"
            >
              + Add Subject
            </button>
          </div>

          {subjects.map((s) => (
            <div
              key={s.id}
              className="grid grid-cols-1 sm:grid-cols-4 gap-3 border border-slate-700 p-3 rounded-xl bg-slate-900"
            >
              {/* SUBJECT */}
              <div>
                <label className="text-xs text-slate-300">Subject</label>
                <select
                  className={input}
                  value={s.subjectName}
                  onChange={(e) =>
                    updateSubjectField(s.id, "subjectName", e.target.value)
                  }
                >
                  <option value="">Select Subject</option>
                  {SUBJECT_OPTIONS.map((opt) => (
                    <option key={opt.name}>{opt.name}</option>
                  ))}
                </select>
              </div>

              {/* THEORY */}
              <div>
                <label className="text-xs text-slate-300">Theory (0–100)</label>
                <select
                  className={input}
                  value={s.theory}
                  onChange={(e) =>
                    updateSubjectField(s.id, "theory", e.target.value)
                  }
                >
                  <option value="">Select</option>
                  {THEORY_MARKS_OPTIONS.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>

              {/* PRACTICAL */}
              <div>
                <label className="text-xs text-slate-300">
                  Practical {s.hasPractical ? "(0–50)" : "(N/A)"}
                </label>
                <select
                  className={input}
                  disabled={!s.hasPractical}
                  value={s.practical}
                  onChange={(e) =>
                    updateSubjectField(s.id, "practical", e.target.value)
                  }
                >
                  <option value="">
                    {s.hasPractical ? "Select" : "Not Applicable"}
                  </option>

                  {s.hasPractical &&
                    PRACTICAL_MARKS_OPTIONS.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                </select>
              </div>

              {/* REMOVE */}
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => removeSubjectRow(s.id)}
                  className="px-4 py-2 bg-red-600/20 border border-red-500 text-red-300 rounded-xl text-xs hover:bg-red-500 hover:text-white"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* SAVE or UPDATE BUTTON */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className={`px-6 py-2 rounded-xl text-white text-sm ${
              editingId ? "bg-yellow-600 hover:bg-yellow-500" : "bg-indigo-600 hover:bg-indigo-500"
            }`}
          >
            {editingId ? "Update Result" : "Save Result"}
          </button>
        </div>
      </form>

      {/* RESULTS LIST */}
      <div className="grid gap-4 lg:grid-cols-2">

        {records.length === 0 ? (
          <p className="text-xs text-slate-500">No results found.</p>
        ) : (
          records.map((r) => (
            <div
              key={r.id}
              className="border border-slate-700 rounded-2xl p-4 bg-slate-900/70"
            >
              <div className="flex justify-between">
                <div>
                  <p className="text-sm font-bold text-white">{r.studentName}</p>
                  <p className="text-xs text-slate-400">Enroll: {r.enrollmentNo || "-"}</p>
                  <p className="text-xs text-slate-400">Class {r.className}</p>
                </div>

                <div className="text-right">
                  <p className="text-[11px] text-slate-400">Percentage</p>
                  <p className="text-xl font-semibold text-white">{r.percentage}%</p>
                  <p className="text-[11px] text-slate-400">Grade {r.grade}</p>
                </div>
              </div>

              {/* SUBJECT TABLE */}
              <div className="mt-3 overflow-x-auto">
                <table className="min-w-[320px] w-full text-xs">
                  <thead className="text-slate-400">
                    <tr>
                      <th className="py-1 text-left">Subject</th>
                      <th className="py-1 text-center">Theory</th>
                      <th className="py-1 text-center">Practical</th>
                      <th className="py-1 text-right">Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    {r.subjects.map((s, i) => (
                      <tr key={i}>
                        <td className="py-1">{s.name}</td>
                        <td className="py-1 text-center">{s.theory}</td>
                        <td className="py-1 text-center">{s.practical}</td>
                        <td className="py-1 text-right">{s.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex justify-between mt-3">
                <button
                  onClick={() => handleEdit(r)}
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(r.id)}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  Delete
                </button>
              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}
