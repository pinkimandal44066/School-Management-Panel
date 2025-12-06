import React from "react";

const menuItems = [
  "Dashboard",
  "Fee Management",
  "Attendance",
  "Admission Form",
  "Result",
  "Report Management",
  "Class Module Set",
  "I-Card",
];

export function AdminLayout({ activeMenu, setActiveMenu, children, onLogout, adminName }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex md:flex-col w-64 bg-slate-900/80 border-r border-slate-800 backdrop-blur-xl">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="h-9 w-9 rounded-2xl bg-indigo-500/80 flex items-center justify-center text-xl font-bold">
            S
          </div>
          <div className="ml-3">
            <p className="text-sm font-semibold tracking-wide">Admin Panel</p>
      
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveMenu(item)}
              className={`w-full text-left px-5 py-2.5 text-sm rounded-xl transition-all duration-200 
              ${
                activeMenu === item
                  ? "bg-indigo-500/90 text-white shadow-lg shadow-indigo-500/30"
                  : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Mobile Drawer */}
      <aside
        className={`fixed z-50 inset-y-0 left-0 w-64 bg-slate-900/95 border-r border-slate-800 transform transition-transform duration-200 md:hidden
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="h-9 w-9 rounded-2xl bg-indigo-500/80 flex items-center justify-center text-xl font-bold">
            S
          </div>
          <div className="ml-3">
            <p className="text-sm font-semibold tracking-wide">Smart School</p>
            <p className="text-xs text-slate-400">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => {
                setActiveMenu(item);
                setSidebarOpen(false);
              }}
              className={`w-full text-left px-5 py-2.5 text-sm rounded-xl transition-all duration-200 
              ${
                activeMenu === item
                  ? "bg-indigo-500/90 text-white shadow-lg shadow-indigo-500/30"
                  : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 border-b border-slate-800 bg-slate-950/70 backdrop-blur-xl flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-3">
            {/* Mobile menu button */}
            <button
              className="md:hidden inline-flex items-center justify-center rounded-xl border border-slate-700/60 p-2"
              onClick={() => setSidebarOpen(true)}
            >
              <span className="sr-only">Open menu</span>
              <div className="space-y-1">
                <span className="block h-0.5 w-5 bg-slate-100"></span>
                <span className="block h-0.5 w-4 bg-slate-300"></span>
                <span className="block h-0.5 w-6 bg-slate-100"></span>
              </div>
            </button>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                School Management
              </p>
              <h1 className="text-lg font-semibold leading-tight">
                {activeMenu === "Dashboard" ? "Admin Dashboard" : activeMenu}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs text-slate-400">Logged in as</span>
              <span className="text-sm font-medium">{adminName || "Admin"}</span>
            </div>
            <button
              onClick={onLogout}
              className="text-xs px-3 py-1.5 rounded-full border border-slate-700/80 hover:border-red-400 hover:text-red-300 transition"
            >
              Logout
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export function StudentLayout({ children, studentName, onLogout }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-50">
      <header className="h-16 border-b border-slate-800 bg-slate-950/70 backdrop-blur-xl flex items-center justify-between px-4 md:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Student Panel
          </p>
          <h1 className="text-lg font-semibold leading-tight">
            Welcome, {studentName || "Student"}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onLogout}
            className="text-xs px-3 py-1.5 rounded-full border border-slate-700/80 hover:border-red-400 hover:text-red-300 transition"
          >
            Logout
          </button>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
        {children}
      </main>
    </div>
  );
}
