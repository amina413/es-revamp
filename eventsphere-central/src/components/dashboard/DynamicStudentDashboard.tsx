import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { StudentDashboardContent } from "./StudentDashboardContent";

export const DynamicStudentDashboard = () => {
  const [activeSection, setActiveSection] = useState("dashboard");

  return (
    <div className="flex flex-col h-screen bg-background"> {/* ✅ full viewport height */}
      {/* Navbar stays at the top */}
      <Navbar variant="dashboard" />

      {/* Sidebar + Content take up ALL remaining space */}
      <div className="flex flex-1 min-h-0"> {/* ✅ flex-1 makes this fill remaining space */}
        <Sidebar
          variant="student"
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <StudentDashboardContent activeSection={activeSection} />
        </main>
      </div>
    </div>
  );
};


