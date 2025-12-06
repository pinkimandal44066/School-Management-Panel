import React from "react";

export default function RoleSelect({ onSelect }) {
  const options = [
    { title: "Admin", role: "admin", color: "from-indigo-500/40 to-purple-500/20" },
    { title: "Student", role: "student", color: "from-emerald-500/40 to-cyan-500/20" },
    { title: "Enquiry", role: "enquiry", color: "from-pink-500/40 to-red-500/20" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-4xl w-full text-center space-y-10">
        
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
            SCHOOL MANAGEMENT
          </p>
          <h1 className="text-3xl font-semibold text-white mt-2">
            Choose Your Access
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Continue as Admin, Student, or Enquiry
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {options.map((op) => (
            <div
              key={op.role}
              onClick={() => onSelect(op.role)}
              className={`
                cursor-pointer p-6 rounded-3xl 
                bg-gradient-to-br ${op.color}
                backdrop-blur-xl border border-white/10
                shadow-lg shadow-black/40
                hover:shadow-xl hover:-translate-y-1 
                transition-all duration-300
              `}
            >
              <h2 className="text-xl font-semibold text-white mb-2">
                {op.title}
              </h2>
              <p className="text-sm text-slate-300">
                Click to continue →
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
