import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
  variant: "student" | "organizer";
}

export const DashboardLayout = ({ children, variant }: DashboardLayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navbar stays at the top */}
      <Navbar variant="dashboard" />

      {/* Sidebar + main content fill remaining space */}
      <div className="flex flex-1">
        <Sidebar variant={variant} /> {/* ✅ Sidebar will now fill height */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
