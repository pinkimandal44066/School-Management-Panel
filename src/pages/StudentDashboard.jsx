import React from "react";
import { StudentLayout } from "../components/Layout.jsx";
import { loadArray } from "../utils/storage";

export default function StudentDashboard({ student, onLogout }) {
  const name = student?.name || "Student";
  const id = student?.studentId || "N/A";

  const feeRecords = loadArray("feeRecords").filter(
    (r) => r.studentId === id
  );
  const attendanceRecords = loadArray("attendanceRecords").filter(
    (r) => r.studentId === id
  );
  const results = loadArray("results").filter(
    (r) => r.studentId === id
  );

  const overallAttendance =
    attendanceRecords.length === 0
      ? null
      : Math.round(
          (attendanceRecords.filter((r) => r.status === "Present").length /
            attendanceRecords.length) *
            100
        );

  return (
    <StudentLayout studentName={name} onLogout={onLogout}>
      <div className="space-y-6 max-w-5xl mx-auto">
        <section className="grid gap-4 sm:grid-cols-3">
          <InfoCard label="Enrollment No." value={id} />
          <InfoCard
            label="Overall Attendance"
            value={
              overallAttendance === null ? "N/A" : `${overallAttendance}%`
            }
            sub={
              overallAttendance === null
                ? "No attendance data yet"
                : "Based on saved records"
            }
          />
          <InfoCard
            label="Pending Fee (demo)"
            value={
              feeRecords.length === 0
                ? "N/A"
                : `₹${feeRecords
                    .filter((f) => f.status === "Pending")
                    .reduce((sum, f) => sum + (f.amount || 0), 0)}`
            }
            sub="From feeRecords localStorage"
          />
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <SectionCard title="Recent Attendance">
            {attendanceRecords.length === 0 ? (
              <p className="text-xs text-slate-400">
                No attendance records yet.
              </p>
            ) : (
              <ul className="text-xs text-slate-300 space-y-1.5">
                {attendanceRecords
                  .slice(-5)
                  .reverse()
                  .map((r) => (
                    <li key={r.id} className="flex justify-between">
                      <span>{r.date}</span>
                      <span
                        className={
                          r.status === "Present"
                            ? "text-emerald-400"
                            : r.status === "Absent"
                            ? "text-red-400"
                            : "text-amber-300"
                        }
                      >
                        {r.status}
                      </span>
                    </li>
                  ))}
              </ul>
            )}
          </SectionCard>

          <SectionCard title="Fee Records">
            {feeRecords.length === 0 ? (
              <p className="text-xs text-slate-400">
                No fee records yet.
              </p>
            ) : (
              <ul className="text-xs text-slate-300 space-y-1.5">
                {feeRecords.slice(-5).reverse().map((f) => (
                  <li key={f.id} className="flex justify-between">
                    <span>
                      {f.month} • ₹{f.amount}
                    </span>
                    <span
                      className={
                        f.status === "Paid"
                          ? "text-emerald-400"
                          : "text-amber-300"
                      }
                    >
                      {f.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </SectionCard>

          <SectionCard title="Latest Result">
            {results.length === 0 ? (
              <p className="text-xs text-slate-400">
                No result published yet.
              </p>
            ) : (
              results
                .slice(-1)
                .map((r) => (
                  <div key={r.id} className="space-y-2">
                    <p className="text-xs text-slate-300">
                      Class {r.className} • {r.term}
                    </p>
                    <p className="text-lg font-semibold">
                      {r.percentage}%{" "}
                      <span className="text-xs text-slate-400">
                        (Grade {r.grade})
                      </span>
                    </p>
                    <table className="w-full text-[11px] mt-1">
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
                  </div>
                ))
            )}
          </SectionCard>

          <SectionCard title="Notices (Static Demo)">
            <ul className="text-xs text-slate-300 space-y-1.5">
              <li>• PTM scheduled next Saturday.</li>
              <li>• Submit pending assignments by Friday.</li>
              <li>• Sports day registrations are open.</li>
            </ul>
          </SectionCard>
        </section>
      </div>
    </StudentLayout>
  );
}

const InfoCard = ({ label, value, sub }) => (
  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm shadow-black/40 
    hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-200">
    <p className="text-xs text-slate-400 mb-1">{label}</p>
    <p className="text-xl font-semibold mb-1">{value}</p>
    {sub && <p className="text-xs text-slate-400">{sub}</p>}
  </div>
);

const SectionCard = ({ title, children }) => (
  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:p-5 space-y-3">
    <div className="flex items-center justify-between">
      <h2 className="text-sm font-semibold text-slate-100">{title}</h2>
      <span className="text-[10px] px-2 py-0.5 rounded-full border border-slate-700 text-slate-400">
        Student View
      </span>
    </div>
    {children}
  </div>
);
