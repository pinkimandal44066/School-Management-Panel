import React from "react";
import { AdminLayout } from "../components/Layout.jsx";
import FeeManagement from "./FeeManagement.jsx";
import Attendance from "./Attendance.jsx";
import AdmissionForm from "./AdmissionForm.jsx";
import ClassModuleSet from "./ClassModuleSet.jsx";
import ResultManagement from "./ResultManagement.jsx";
import ReportManagement from "./ReportManagement.jsx";
import ICardGenerator from "./ICardGenerator.jsx";

const StatCard = ({ label, value, chip, sub }) => (
  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm shadow-black/40 
    hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-200">
    <div className="flex items-center justify-between mb-2">
      <p className="text-xs text-slate-400">{label}</p>
      <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-500/50">
        {chip}
      </span>
    </div>
    <p className="text-2xl font-semibold mb-1">{value}</p>
    <p className="text-xs text-slate-400">{sub}</p>
  </div>
);

const ModuleCard = ({ title, desc, onClick }) => (
  <button
    onClick={onClick}
    className="w-full rounded-2xl border border-slate-800 bg-slate-900/50 p-4 text-left 
      hover:border-indigo-400/80 hover:bg-slate-900/90 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/20
      transition-all duration-200"
  >
    <p className="text-sm font-semibold mb-1">{title}</p>
    <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
  </button>
);

function DashboardHome({ setActiveMenu }) {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Total Students (demo)"
          value="1,248"
          chip="Static"
          sub="You can connect with admissions later"
        />
        <StatCard
          label="Today’s Attendance (demo)"
          value="92%"
          chip="Static"
          sub="Example KPI for interview"
        />
        <StatCard
          label="Pending Fees (demo)"
          value="₹ 2.4L"
          chip="Static"
          sub="Explain logic using feeRecords"
        />
      </section>

      <section>
        <h2 className="text-sm font-semibold text-slate-200 mb-3">
          Quick Access Modules
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ModuleCard
            title="Fee Management"
            desc="Create & track fee records stored in localStorage."
            onClick={() => setActiveMenu("Fee Management")}
          />
          <ModuleCard
            title="Attendance"
            desc="Daily student attendance entries."
            onClick={() => setActiveMenu("Attendance")}
          />
          <ModuleCard
            title="Admission Form"
            desc="Manage admission applications."
            onClick={() => setActiveMenu("Admission Form")}
          />
          <ModuleCard
            title="Result & Report Card"
            desc="Enter marks and generate simple report cards."
            onClick={() => setActiveMenu("Result")}
          />
          <ModuleCard
            title="Class Module Set"
            desc="Configure classes, sections & subjects."
            onClick={() => setActiveMenu("Class Module Set")}
          />
          <ModuleCard
            title="I-Card"
            desc="Store info required for Enrollment No. cards."
            onClick={() => setActiveMenu("I-Card")}
          />
          <ModuleCard
            title="Report Management"
            desc="Keep notes of key academic/fee reports."
            onClick={() => setActiveMenu("Report Management")}
          />
          <ModuleCard
            title="Back to Dashboard"
            desc="Overview screen with stats."
            onClick={() => setActiveMenu("Dashboard")}
          />
        </div>
      </section>
    </div>
  );
}

export default function AdminDashboard({ activeMenu, setActiveMenu, onLogout, adminName }) {
  let content = null;

  switch (activeMenu) {
    case "Fee Management":
      content = <FeeManagement />;
      break;
    case "Attendance":
      content = <Attendance />;
      break;
    case "Admission Form":
      content = <AdmissionForm />;
      break;
    case "Class Module Set":
      content = <ClassModuleSet />;
      break;
    case "Result":
      content = <ResultManagement />;
      break;
    case "Report Management":
      content = <ReportManagement />;
      break;
    case "I-Card":
      content = <ICardGenerator />;
      break;
    default:
      content = <DashboardHome setActiveMenu={setActiveMenu} />;
  }

  return (
    <AdminLayout
      activeMenu={activeMenu}
      setActiveMenu={setActiveMenu}
      onLogout={onLogout}
      adminName={adminName}
    >
      {content}
    </AdminLayout>
  );
}
