import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { OrganizerDashboardContent } from "./OrganizerDashboardContent";

export const DynamicOrganizerDashboard = () => {
  // just use plain string, easier for now
  const [activeSection, setActiveSection] = useState("dashboard");

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navbar stays at the top */}
      <Navbar variant="dashboard" />

      {/* Sidebar + Content take up remaining space */}
      <div className="flex flex-1 min-h-0">
        <Sidebar
          variant="organizer"
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <OrganizerDashboardContent activeSection={activeSection} />
        </main>
      </div>
    </div>
  );
};



