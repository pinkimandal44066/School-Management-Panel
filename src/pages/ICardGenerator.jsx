import React from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

const KEY = "icards";

export default function ICardGenerator() {
  const [studentName, setStudentName] = React.useState("");
  const [studentId, setStudentId] = React.useState("");
  const [className, setClassName] = React.useState("");
  const [bloodGroup, setBloodGroup] = React.useState("");
  const [guardian, setGuardian] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [cards, setCards] = React.useState([]);

  React.useEffect(() => {
    setCards(loadArray(KEY));
  }, []);

  function persist(list) {
    setCards(list);
    saveArray(KEY, list);
  }

  function handleAdd(e) {
    e.preventDefault();
    if (!studentName || !studentId || !className) {
      alert("Name, ID & class required");
      return;
    }
    const card = {
      id: uid(),
      studentName,
      studentId,
      className,
      bloodGroup,
      guardian,
      phone,
      address,
    };
    persist([...cards, card]);
    setStudentName("");
    setStudentId("");
    setClassName("");
    setBloodGroup("");
    setGuardian("");
    setPhone("");
    setAddress("");
  }

  function handleDelete(id) {
    if (!confirm("Delete this ID card?")) return;
    persist(cards.filter((c) => c.id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">I-Card Generator</h2>
  
      </div>

      <form
        onSubmit={handleAdd}
        className="grid gap-3 md:grid-cols-3 border border-slate-700 rounded-2xl p-4 bg-slate-900/60"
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
          <label className="text-xs text-slate-300">Blood Group</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Guardian Name</label>
          <input
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"
            value={guardian}
            onChange={(e) => setGuardian(e.target.value)}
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
        <div className="space-y-1 md:col-span-3">
          <label className="text-xs text-slate-300">Address</label>
          <textarea
            rows={2}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>
        <div className="md:col-span-3 flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-500 text-sm font-medium hover:bg-indigo-400"
          >
            Save ID Card
          </button>
        </div>
      </form>

      <div className="grid gap-4 md:grid-cols-3">
        {cards.length === 0 && (
          <p className="text-xs text-slate-500">
            No ID cards saved yet.
          </p>
        )}
        {cards.map((c) => (
          <div
            key={c.id}
            className="relative border border-slate-700 rounded-2xl p-3 bg-gradient-to-br from-slate-900 to-slate-950 shadow-lg"
          >
            <div className="absolute inset-x-3 top-3 h-6 bg-indigo-500/70 rounded-xl blur-xl" />
            <div className="relative space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-slate-200">
                    Smart School
                  </p>
                  <p className="text-[10px] text-slate-300">Student ID Card</p>
                </div>
                <div className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-600 flex items-center justify-center text-xs">
                  Photo
                </div>
              </div>
              <div className="border-t border-slate-700 pt-2 space-y-1 text-[11px]">
                <p className="font-semibold text-slate-50">
                  {c.studentName} <span className="text-slate-400">({c.studentId})</span>
                </p>
                <p className="text-slate-300">Class: {c.className}</p>
                {c.bloodGroup && <p className="text-slate-300">Blood: {c.bloodGroup}</p>}
                {c.guardian && <p className="text-slate-300">Guardian: {c.guardian}</p>}
                {c.phone && <p className="text-slate-300">Phone: {c.phone}</p>}
                {c.address && (
                  <p className="text-slate-400 text-[10px]">Address: {c.address}</p>
                )}
              </div>
            </div>
            <button
              className="absolute bottom-2 right-2 text-[10px] text-red-300 hover:text-red-200"
              onClick={() => handleDelete(c.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
