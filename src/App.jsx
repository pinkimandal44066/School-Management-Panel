import React from "react";
import RoleSelect from "./pages/RoleSelect.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import EnquiryForm from "./pages/EnquiryForm.jsx";

export default function App() {
  const [stage, setStage] = React.useState(
    () => localStorage.getItem("schoolAppStage") || "roleSelect"
  );

  const [currentUser, setCurrentUser] = React.useState(
    () => JSON.parse(localStorage.getItem("schoolAppCurrentUser") || "null")
  );

const [activeMenu, setActiveMenu] = React.useState(
  () => localStorage.getItem("schoolActiveMenu") || "Dashboard"
);

React.useEffect(() => {
  localStorage.setItem("schoolActiveMenu", activeMenu);
}, [activeMenu]);

  // Save stage
  React.useEffect(() => {
    localStorage.setItem("schoolAppStage", stage);
  }, [stage]);

  // Save user
  React.useEffect(() => {
    if (currentUser) {
      localStorage.setItem("schoolAppCurrentUser", JSON.stringify(currentUser));
    }
  }, [currentUser]);

  // 🔥 SUPER IMPORTANT FIX
  // Agar stage dashboard ho BUT currentUser null ho → roleSelect par bhej do
  React.useEffect(() => {
    if (stage === "dashboard" && !currentUser) {
      setStage("roleSelect");
      localStorage.setItem("schoolAppStage", "roleSelect");
    }
  }, [stage, currentUser]);

  function handleLogout() {
    setCurrentUser(null);
    localStorage.removeItem("schoolAppCurrentUser");
    setStage("roleSelect");
  }

  function handleRoleSelect(role) {
    if (role === "admin") {
      const user = { role: "admin", name: "Admin User" };
      setCurrentUser(user);
      setStage("dashboard");
    }

    if (role === "student") {
      const user = {
        role: "student",
        name: "Student User",
        studentId: "STU-001",
      };
      setCurrentUser(user);
      setStage("dashboard");
    }

    if (role === "enquiry") {
      setStage("enquiry");
    }
  }

  // ----------- SCREENS -----------

  if (stage === "roleSelect") {
    return <RoleSelect onSelect={handleRoleSelect} />;
  }

  if (stage === "enquiry") {
    return <EnquiryForm onBack={() => setStage("roleSelect")} />;
  }

  if (stage === "dashboard" && currentUser) {
    if (currentUser.role === "admin") {
      return (
        <AdminDashboard
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
          onLogout={handleLogout}
          adminName={currentUser.name}
        />
      );
    }

    if (currentUser.role === "student") {
      return <StudentDashboard student={currentUser} onLogout={handleLogout} />;
    }
  }

  return null;
}
