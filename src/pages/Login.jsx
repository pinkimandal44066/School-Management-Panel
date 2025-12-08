// import React from "react";

// export default function Login({ onLogin }) {
//   const [role, setRole] = React.useState("admin");
//   const [name, setName] = React.useState("");
//   const [studentId, setStudentId] = React.useState("");

//   function handleSubmit(e) {
//     e.preventDefault();

//     if (!name.trim()) {
//       alert("Please enter name");
//       return;
//     }

//     if (role === "student" && !studentId.trim()) {
//       alert("Please enter Enrollment No.");
//       return;
//     }

//     const user = {
//       role,
//       name: name.trim(),
//       studentId: role === "student" ? studentId.trim() : null,
//     };

//     localStorage.setItem("schoolAppCurrentUser", JSON.stringify(user));
//     onLogin(user);
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
//       <div className="max-w-md w-full">
//         <div className="mb-8 text-center space-y-2">
//           <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
//             School Management
//           </p>
//           <h1 className="text-2xl font-semibold text-slate-50">
//             Login to Continue
//           </h1>
//           <p className="text-xs text-slate-400">
//             Role select karein. Data localStorage me store hoga.
//           </p>
//         </div>

//         <div className="relative rounded-3xl border border-slate-800 bg-slate-900/60 shadow-[0_0_40px_rgba(15,23,42,0.9)] overflow-hidden">
//           <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl" />
//           <div className="relative p-6 sm:p-8 space-y-6">
//             <div className="flex gap-2 bg-slate-900/80 p-1 rounded-2xl border border-slate-800">
//               <button
//                 type="button"
//                 onClick={() => setRole("admin")}
//                 className={`flex-1 py-2 text-xs sm:text-sm rounded-xl transition-all ${
//                   role === "admin"
//                     ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/40"
//                     : "text-slate-300 hover:bg-slate-800"
//                 }`}
//               >
//                 Admin
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setRole("student")}
//                 className={`flex-1 py-2 text-xs sm:text-sm rounded-xl transition-all ${
//                   role === "student"
//                     ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/40"
//                     : "text-slate-300 hover:bg-slate-800"
//                 }`}
//               >
//                 Student
//               </button>
//             </div>

//             <form className="space-y-4" onSubmit={handleSubmit}>
//               <div className="space-y-1">
//                 <label className="block text-xs text-slate-300">
//                   {role === "admin" ? "Admin Name" : "Student Name"}
//                 </label>
//                 <input
//                   type="text"
//                   className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Enter name"
//                 />
//               </div>

//               {role === "student" && (
//                 <div className="space-y-1">
//                   <label className="block text-xs text-slate-300">
//                     Enrollment No. / Roll No
//                   </label>
//                   <input
//                     type="text"
//                     className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
//                     value={studentId}
//                     onChange={(e) => setStudentId(e.target.value)}
//                     placeholder="e.g. STU-001"
//                   />
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 className="w-full mt-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400 py-2.5 text-sm font-medium text-slate-950 shadow-lg shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.99] transition-transform"
//               >
//                 Login as {role === "admin" ? "Admin" : "Student"}
//               </button>
//             </form>

//             <p className="text-[10px] text-slate-500 text-center">
//               Demo ke liye koi bhi naam & ID use kar sakte ho.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React from "react";

export default function Login({ onLogin }) {
  const [role, setRole] = React.useState("admin");
  const [name, setName] = React.useState("");
  const [studentId, setStudentId] = React.useState("");

  // 👉 Enquiry ke liye extra state
  const [showEnquiryModal, setShowEnquiryModal] = React.useState(false);
  const [enquiryName, setEnquiryName] = React.useState("");
  const [enquiryEmail, setEnquiryEmail] = React.useState("");
  const [enquiryPhone, setEnquiryPhone] = React.useState("");
  const [enquiryMessage, setEnquiryMessage] = React.useState("");

  function handleSubmit(e) {
    e.preventDefault();

    // 👉 Sirf admin / student ke liye login hoga
    if (role === "enquiry") {
      // enquiry ke time form submit ka koi use nahi, direct return
      return;
    }

    if (!name.trim()) {
      alert("Please enter name");
      return;
    }

    if (role === "student" && !studentId.trim()) {
      alert("Please enter Enrollment No.");
      return;
    }

    const user = {
      role,
      name: name.trim(),
      studentId: role === "student" ? studentId.trim() : null,
    };

    localStorage.setItem("schoolAppCurrentUser", JSON.stringify(user));
    onLogin(user);
  }

  // 👉 Enquiry form submit
  function handleEnquirySubmit(e) {
    e.preventDefault();

    if (
      !enquiryName.trim() ||
      !enquiryEmail.trim() ||
      !enquiryPhone.trim() ||
      !enquiryMessage.trim()
    ) {
      alert("Please fill all enquiry fields");
      return;
    }

    const existing =
      JSON.parse(localStorage.getItem("schoolAppEnquiries") || "[]") || [];

    existing.push({
      id: Date.now(),
      name: enquiryName.trim(),
      email: enquiryEmail.trim(),
      phone: enquiryPhone.trim(),
      message: enquiryMessage.trim(),
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem("schoolAppEnquiries", JSON.stringify(existing));

    alert("Thank you! Your enquiry has been saved.");

    // reset
    setEnquiryName("");
    setEnquiryEmail("");
    setEnquiryPhone("");
    setEnquiryMessage("");
    setShowEnquiryModal(false);
    setRole("admin"); // wapas normal login view
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md w-full">
        <div className="mb-8 text-center space-y-2">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
            School Management
          </p>
          <h1 className="text-2xl font-semibold text-slate-50">
            Login to Continue
          </h1>
        
        </div>

        <div className="relative rounded-3xl border border-slate-800 bg-slate-900/60 shadow-[0_0_40px_rgba(15,23,42,0.9)] overflow-hidden">
          <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="relative p-6 sm:p-8 space-y-6">
            {/* 🔘 Role toggle: Admin / Student / Enquiry */}
            <div className="flex gap-2 bg-slate-900/80 p-1 rounded-2xl border border-slate-800">
              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`flex-1 py-2 text-xs sm:text-sm rounded-xl transition-all ${
                  role === "admin"
                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/40"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => setRole("student")}
                className={`flex-1 py-2 text-xs sm:text-sm rounded-xl transition-all ${
                  role === "student"
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/40"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole("enquiry");
                  setShowEnquiryModal(true);
                }}
                className={`flex-1 py-2 text-xs sm:text-sm rounded-xl transition-all ${
                  role === "enquiry"
                    ? "bg-sky-500 text-white shadow-lg shadow-sky-500/40"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                Enquiry
              </button>
            </div>

            {/* 🧾 Login form sirf Admin / Student ke liye */}
            {role !== "enquiry" && (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-1">
                  <label className="block text-xs text-slate-300">
                    {role === "admin" ? "Admin Name" : "Student Name"}
                  </label>
                  <input
                    type="text"
                    className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter name"
                  />
                </div>

                {role === "student" && (
                  <div className="space-y-1">
                    <label className="block text-xs text-slate-300">
                      Enrollment No. / Roll No
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="e.g. STU-001"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full mt-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400 py-2.5 text-sm font-medium text-slate-950 shadow-lg shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.99] transition-transform"
                >
                  Login as {role === "admin" ? "Admin" : "Student"}
                </button>
              </form>
            )}

            {role === "enquiry" && (
              <p className="text-[11px] text-slate-400 text-center">
                Enquiry form open ho chuka hai. Fill karke submit karein.
              </p>
            )}

            <p className="text-[10px] text-slate-500 text-center">
              Demo ke liye koi bhi naam & ID use kar sakte ho.
            </p>
          </div>
        </div>
      </div>

      {/* 🪟 Enquiry Modal */}
      {showEnquiryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900/95 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-50">
                Enquiry Form
              </h2>
              <button
                onClick={() => {
                  setShowEnquiryModal(false);
                  setRole("admin");
                }}
                className="text-xs text-slate-400 hover:text-slate-200"
              >
                ✕ Close
              </button>
            </div>

            <form className="space-y-3" onSubmit={handleEnquirySubmit}>
              <div className="space-y-1">
                <label className="block text-xs text-slate-300">Full Name</label>
                <input
                  type="text"
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                  value={enquiryName}
                  onChange={(e) => setEnquiryName(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs text-slate-300">Email</label>
                <input
                  type="email"
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                  value={enquiryEmail}
                  onChange={(e) => setEnquiryEmail(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs text-slate-300">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                  value={enquiryPhone}
                  onChange={(e) => setEnquiryPhone(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs text-slate-300">
                  Enter your message
                </label>
                <textarea
                  rows={3}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition resize-none"
                  value={enquiryMessage}
                  onChange={(e) => setEnquiryMessage(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-400 py-2.5 text-sm font-medium text-slate-950 shadow-lg shadow-sky-500/40 hover:scale-[1.02] active:scale-[0.99] transition-transform"
              >
                Submit Enquiry
              </button>
            </form>

            <p className="text-[10px] text-slate-500 text-center">
              Enquiries localStorage me{" "}
              <span className="font-mono">schoolAppEnquiries</span> key se save hoti hain.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
