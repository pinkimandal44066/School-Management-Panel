import React from "react";
import { loadArray, saveArray, uid } from "../utils/storage";

const KEY = "admissions";

export default function AdmissionForm() {
  const [name, setName] = React.useState("");
  const [motherName, setMotherName] = React.useState("");
  const [fatherName, setFatherName] = React.useState("");
  const [guardianName, setGuardianName] = React.useState("");

  const [className, setClassName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");

  const [address, setAddress] = React.useState("");
  const [address2, setAddress2] = React.useState("");

  const [state, setState] = React.useState("");
  const [district, setDistrict] = React.useState("");
  const [pincode, setPincode] = React.useState("");

  const [status, setStatus] = React.useState("Pending");
  const [records, setRecords] = React.useState([]);
  const [editingId, setEditingId] = React.useState(null);

  const indianStates = [
    "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa",
    "Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala",
    "Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland",
    "Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
    "Uttar Pradesh","Uttarakhand","West Bengal","Delhi","J&K","Ladakh"
  ];

  React.useEffect(() => {
    setRecords(loadArray(KEY));
  }, []);

  function persist(list) {
    setRecords(list);
    saveArray(KEY, list);
  }

  function resetForm() {
    setName("");
    setMotherName("");
    setFatherName("");
    setGuardianName("");
    setClassName("");
    setPhone("");
    setEmail("");
    setAddress("");
    setAddress2("");
    setState("");
    setDistrict("");
    setPincode("");
    setStatus("Pending");
    setEditingId(null);
  }

  function handleSave(e) {
    e.preventDefault();

    const data = {
      id: editingId || uid(),
      name, motherName, fatherName, guardianName,
      className, phone, email,
      address, address2, state, district, pincode,
      status,
    };

    if (editingId) {
      persist(records.map((r) => (r.id === editingId ? data : r)));
    } else {
      persist([...records, data]);
    }

    resetForm();
  }

  function handleEdit(r) {
    setEditingId(r.id);

    setName(r.name);
    setMotherName(r.motherName);
    setFatherName(r.fatherName);
    setGuardianName(r.guardianName);
    setClassName(r.className);
    setPhone(r.phone);
    setEmail(r.email);
    setAddress(r.address);
    setAddress2(r.address2);
    setState(r.state);
    setDistrict(r.district);
    setPincode(r.pincode);
    setStatus(r.status);
  }

  function handleDelete(id) {
    if (!confirm("Delete this record?")) return;
    persist(records.filter((r) => r.id !== id));
  }

  function toggleStatus(id) {
    persist(
      records.map((r) =>
        r.id === id ? 
        { ...r, status: r.status === "Approved" ? "Pending" : "Approved" } 
        : r
      )
    );
  }

  const inputClass =
    "w-full bg-slate-800/60 text-white border border-slate-600 rounded-xl px-3 py-2 text-sm";

  return (
    <div className="space-y-6 w-full">

   
      {/* RESPONSIVE FORM FIXED */}
      <form
        onSubmit={handleSave}
        className="
          grid gap-4 
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          border border-slate-700 rounded-2xl 
          p-5 bg-slate-900/60
        "
      >
        
        {/* BASIC FIELDS */}
        <div><label className="text-xs text-slate-300">Student Name</label>
          <input className={inputClass} value={name} onChange={(e)=>setName(e.target.value)} /></div>

        <div><label className="text-xs text-slate-300">Mother Name</label>
          <input className={inputClass} value={motherName} onChange={(e)=>setMotherName(e.target.value)} /></div>

        <div><label className="text-xs text-slate-300">Father Name</label>
          <input className={inputClass} value={fatherName} onChange={(e)=>setFatherName(e.target.value)} /></div>

        <div><label className="text-xs text-slate-300">Guardian Name (Optional)</label>
          <input className={inputClass} value={guardianName} onChange={(e)=>setGuardianName(e.target.value)} /></div>

        <div><label className="text-xs text-slate-300">Class Applied</label>
          <input className={inputClass} value={className} onChange={(e)=>setClassName(e.target.value)} /></div>

        <div><label className="text-xs text-slate-300">Phone</label>
          <input className={inputClass} value={phone} onChange={(e)=>setPhone(e.target.value)} /></div>

        <div><label className="text-xs text-slate-300">Email</label>
          <input className={inputClass} value={email} onChange={(e)=>setEmail(e.target.value)} /></div>

        {/* ADDRESS FIXED */}
        <div><label className="text-xs text-slate-300">Address</label>
          <input className={inputClass} value={address} onChange={(e)=>setAddress(e.target.value)} /></div>

        {/* <div>
          <label className="text-xs text-slate-300">Address Line 2</label>
          <input className={inputClass} value={address2} onChange={(e)=>setAddress2(e.target.value)} /></div> */}

        <div><label className="text-xs text-slate-300">State</label>
          <select className={inputClass} value={state} onChange={(e)=>setState(e.target.value)}>
            <option value="">Select State</option>
            {indianStates.map((s)=>(
              <option key={s} value={s}>{s}</option>
            ))}
          </select></div>

        <div><label className="text-xs text-slate-300">District</label>
          <input className={inputClass} value={district} onChange={(e)=>setDistrict(e.target.value)} /></div>

        <div><label className="text-xs text-slate-300">Pin Code</label>
          <input className={inputClass} value={pincode} onChange={(e)=>setPincode(e.target.value)} /></div>

        {/* SAVE BUTTON FIX */}
        <div className="col-span-full flex justify-end">
          <button className="px-6 py-2 bg-indigo-600 text-white rounded-xl w-full sm:w-auto">
            {editingId ? "Save Changes" : "Save Application"}
          </button>
        </div>

      </form>

      {/* TABLE */}
      <div className="overflow-x-auto border border-slate-700 rounded-2xl">
        <table className="min-w-[750px] text-xs text-white">
          <thead className="bg-slate-800">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Class</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">State</th>
              <th className="p-3 text-left">District</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {records.length === 0 ? (
              <tr><td colSpan={7} className="text-center p-5 text-slate-500">
                No applications yet</td></tr>
            ) : records.map((r)=>(
              <tr key={r.id} className="border-t border-slate-700">

                <td className="p-2">{r.name}</td>
                <td className="p-2">{r.className}</td>
                <td className="p-2">{r.phone}</td>
                <td className="p-2">{r.state}</td>
                <td className="p-2">{r.district}</td>

                <td className="p-2">
                  <button
                    onClick={()=>toggleStatus(r.id)}
                    className={`
                      px-3 py-1 rounded-xl text-[11px] border 
                      ${r.status === "Approved" 
                        ? "text-green-300 border-green-400 bg-green-600/20"
                        : "text-yellow-200 border-yellow-400 bg-yellow-600/20"}
                    `}
                  >
                    {r.status}
                  </button>
                </td>

                <td className="p-2 flex flex-wrap gap-2">
                  <button
                    onClick={()=>handleEdit(r)}
                    className="px-3 py-1 rounded-xl bg-indigo-600/20 text-indigo-300 border border-indigo-400"
                  >
                    Edit
                  </button>

                  <button
                    onClick={()=>handleDelete(r.id)}
                    className="px-3 py-1 rounded-xl bg-red-600/20 text-red-300 border border-red-400"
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
