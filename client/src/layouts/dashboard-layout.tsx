"use client";

import React, { useState } from "react";
import { Sidebar } from "../components/(side-bar)/sidebar";
import { AuthProvider, Header } from "@/components";
interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
}) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <AuthProvider>
      <div className="flex h-screen" style={{ height: "100dvh" }}>
        <Sidebar
          defaultCollapsed={isSidebarCollapsed}
          onCollapse={setIsSidebarCollapsed}
        />

        <main className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <div className="flex-1 overflow-y-auto p-5 transition-all duration-300 overscroll-none">
            {children}
          </div>
        </main>
      </div>
    </AuthProvider>
  );
};
