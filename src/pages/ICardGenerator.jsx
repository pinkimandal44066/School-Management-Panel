import React, { useRef } from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

const KEY = "icards";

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

const indianStates = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan",
  "Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
  "Delhi","Jammu & Kashmir","Ladakh"
];

const bloodGroups = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];

const inputClass =
  "w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none";

export default function ICardGenerator() {
  const [cards, setCards] = React.useState([]);
  const [editingId, setEditingId] = React.useState(null);

  const [studentName, setStudentName] = React.useState("");
  const [motherName, setMotherName] = React.useState("");
  const [fatherName, setFatherName] = React.useState("");
  const [guardianName, setGuardianName] = React.useState("");
  const [studentId, setStudentId] = React.useState("");
  const [className, setClassName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [state, setState] = React.useState("");
  const [district, setDistrict] = React.useState("");
  const [pincode, setPincode] = React.useState("");
  const [bloodGroup, setBloodGroup] = React.useState("");
  const [photo, setPhoto] = React.useState("");

  const fileRef = useRef();

  React.useEffect(() => {
    setCards(loadArray(KEY));
  }, []);

  function persist(list) {
    setCards(list);
    saveArray(KEY, list);
  }

  function handlePhoto(e) {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(f);
  }

  function removePhoto() {
    setPhoto("");
    if (fileRef.current) fileRef.current.value = "";
  }

  function resetForm() {
    setEditingId(null);
    setStudentName("");
    setMotherName("");
    setFatherName("");
    setGuardianName("");
    setStudentId("");
    setClassName("");
    setPhone("");
    setEmail("");
    setAddress("");
    setState("");
    setDistrict("");
    setPincode("");
    setBloodGroup("");
    setPhoto("");
  }

  function handleSave(e) {
    e.preventDefault();

    if (!studentName || !studentId || !className) {
      alert("Student Name, Enrollment No. & Class are required!");
      return;
    }

    const card = {
      id: editingId || uid(),
      studentName,
      motherName,
      fatherName,
      guardianName,
      studentId,
      className,
      phone,
      email,
      address,
      state,
      district,
      pincode,
      bloodGroup,
      photo,
    };

    editingId
      ? persist(cards.map((c) => (c.id === editingId ? card : c)))
      : persist([...cards, card]);

    resetForm();
  }

  function handleEdit(c) {
    setEditingId(c.id);
    setStudentName(c.studentName);
    setMotherName(c.motherName || "");
    setFatherName(c.fatherName || "");
    setGuardianName(c.guardianName || "");
    setStudentId(c.studentId);
    setClassName(c.className);
    setPhone(c.phone || "");
    setEmail(c.email || "");
    setAddress(c.address || "");
    setState(c.state || "");
    setDistrict(c.district || "");
    setPincode(c.pincode || "");
    setBloodGroup(c.bloodGroup || "");
    setPhoto(c.photo || "");
  }

  function handleDelete(id) {
    if (!confirm("Delete this ID card?")) return;
    persist(cards.filter((c) => c.id !== id));
  }

  function handlePrint(id) {
    const c = cards.find((x) => x.id === id);
    if (!c) return;

    const html = `
      <div style="font-family:sans-serif;padding:20px;width:300px;">
        <h2 style="text-align:center;margin:0;">Smart School</h2>
        <p style="text-align:center;font-size:12px;">Student ID Card</p>

        <div style="display:flex;justify-content:space-between;margin-top:10px;">
          <div>
            <p><strong>${c.studentName}</strong></p>
            <p>Enrollment: ${c.studentId}</p>
            <p>Class: ${c.className}</p>
            <p>Blood Group: ${c.bloodGroup}</p>
          </div>

          ${
            c.photo
              ? `<img src="${c.photo}" style="width:70px;height:70px;border-radius:8px;object-fit:cover;border:1px solid #444;" />`
              : ""
          }
        </div>

        <hr style="margin:10px 0;" />
        <p>Mother: ${c.motherName}</p>
        <p>Father: ${c.fatherName}</p>
        ${c.guardianName ? `<p>Guardian: ${c.guardianName}</p>` : ""}
        ${c.phone ? `<p>Phone: ${c.phone}</p>` : ""}
        ${c.email ? `<p>Email: ${c.email}</p>` : ""}
        ${c.address ? `<p>Address: ${c.address}</p>` : ""}
      </div>
    `;

    const win = window.open("", "Print-Window");
    win.document.write(html);
    win.document.close();
    win.print();
    win.close();
  }

  return (
    <div className="space-y-6 w-full max-w-full overflow-x-hidden">
      <h2 className="text-xl font-bold text-white">I-Card Generator</h2>

      {/* FORM */}
      <form
        onSubmit={handleSave}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 p-5 border border-slate-700 rounded-2xl bg-slate-900/70"
      >
        <div>
          <label className="text-xs text-slate-300">Student Name</label>
          <input className={inputClass} value={studentName} onChange={(e)=>setStudentName(e.target.value)} />
        </div>

        <div>
          <label className="text-xs text-slate-300">Mother Name</label>
          <input className={inputClass} value={motherName} onChange={(e)=>setMotherName(e.target.value)} />
        </div>

        <div>
          <label className="text-xs text-slate-300">Father Name</label>
          <input className={inputClass} value={fatherName} onChange={(e)=>setFatherName(e.target.value)} />
        </div>

        <div>
          <label className="text-xs text-slate-300">Guardian Name (Optional)</label>
          <input className={inputClass} value={guardianName} onChange={(e)=>setGuardianName(e.target.value)} />
        </div>

        <div>
          <label className="text-xs text-slate-300">Enrollment No.</label>
          <input className={inputClass} value={studentId} onChange={(e)=>setStudentId(e.target.value)} />
        </div>

        {/* CLASS DROPDOWN */}
        <div>
          <label className="text-xs text-slate-300">Class</label>
          <select className={inputClass} value={className} onChange={(e)=>setClassName(e.target.value)}>
            <option value="">Select Class</option>
            {classOptions.map((cls)=>(
              <option key={cls}>{cls}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs text-slate-300">Phone</label>
          <input className={inputClass} value={phone} onChange={(e)=>setPhone(e.target.value)} />
        </div>

        <div>
          <label className="text-xs text-slate-300">Email</label>
          <input className={inputClass} value={email} onChange={(e)=>setEmail(e.target.value)} />
        </div>

        <div>
          <label className="text-xs text-slate-300">Address</label>
          <input className={inputClass} value={address} onChange={(e)=>setAddress(e.target.value)} />
        </div>

        <div>
          <label className="text-xs text-slate-300">State</label>
          <select className={inputClass} value={state} onChange={(e)=>setState(e.target.value)}>
            <option value="">Select State</option>
            {indianStates.map((s)=>(
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs text-slate-300">District</label>
          <input className={inputClass} value={district} onChange={(e)=>setDistrict(e.target.value)} />
        </div>

        <div>
          <label className="text-xs text-slate-300">Pin Code</label>
          <input className={inputClass} value={pincode} onChange={(e)=>setPincode(e.target.value)} />
        </div>

        {/* BLOOD GROUP DROPDOWN */}
        <div>
          <label className="text-xs text-slate-300">Blood Group</label>
          <select className={inputClass} value={bloodGroup} onChange={(e)=>setBloodGroup(e.target.value)}>
            <option value="">Select Blood Group</option>
            {bloodGroups.map((b)=>(<option key={b}>{b}</option>))}
          </select>
        </div>

        {/* PHOTO */}
        <div className="sm:col-span-2 lg:col-span-3">
          <label className="text-xs text-slate-300">Upload Photo</label>

          <div className="flex items-center gap-4 mt-1">
            {photo ? (
              <img src={photo} className="h-20 w-20 rounded-xl border border-slate-600 object-cover" />
            ) : (
              <div className="h-20 w-20 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-slate-400">
                No Photo
              </div>
            )}

            <div className="space-y-1">
              <input ref={fileRef} type="file" onChange={handlePhoto} className="text-xs text-slate-300" />
              {photo && (
                <button type="button" onClick={removePhoto} className="text-xs text-red-400 hover:text-red-200">
                  Remove Photo
                </button>
              )}
            </div>
          </div>
        </div>

        {/* SAVE BUTTON */}
        <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
          <button
            type="submit"
            className={`px-5 py-2 rounded-xl text-white ${
              editingId ? "bg-yellow-600 hover:bg-yellow-500" : "bg-indigo-600 hover:bg-indigo-500"
            }`}
          >
            {editingId ? "Update ID Card" : "Save ID Card"}
          </button>
        </div>
      </form>

      {/* CARD PREVIEW LIST */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <div key={c.id} className="border border-slate-700 rounded-2xl p-4 bg-slate-900 shadow-lg">

            <div className="flex justify-between">
              <div>
                <p className="text-xs uppercase text-slate-400">Smart School</p>
                <p className="text-[10px] text-slate-500">Student ID Card</p>
              </div>

              {c.photo && (
                <img src={c.photo} className="h-12 w-12 rounded-md border border-slate-600 object-cover" />
              )}
            </div>

            <div className="text-xs text-slate-300 mt-2 space-y-1">
              <p className="font-semibold text-white">{c.studentName}</p>
              <p>Enrollment: {c.studentId}</p>
              <p>Class: {c.className}</p>

              {/* Blood Group Badge */}
              {c.bloodGroup && (
                <span className="inline-block px-2 py-1 bg-red-600/20 text-red-300 text-[10px] rounded-lg border border-red-500/40">
                  Blood Group: {c.bloodGroup}
                </span>
              )}

              <p>Mother: {c.motherName}</p>
              <p>Father: {c.fatherName}</p>
              {c.guardianName && <p>Guardian: {c.guardianName}</p>}
              {c.phone && <p>Phone: {c.phone}</p>}
              {c.email && <p>Email: {c.email}</p>}
              {c.address && <p>Address: {c.address}</p>}
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex justify-between mt-3 text-xs">
              <button className="text-blue-400 hover:text-blue-300" onClick={() => handleEdit(c)}>
                Edit
              </button>

              <button className="text-green-400 hover:text-green-300" onClick={() => handlePrint(c.id)}>
                Print
              </button>

              <button className="text-red-400 hover:text-red-300" onClick={() => handleDelete(c.id)}>
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
