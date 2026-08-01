"use client";

import React from "react";
import { SidebarSection } from "./sidebar-section";
import type { SidebarNavProps } from "../../types";

export const SidebarNav: React.FC<SidebarNavProps> = ({
  sections,
  isCollapsed,
}) => {
  return (
    <nav className="space-y-6">
      {sections.map((section, index) => (
        <SidebarSection
          key={section.id || index}
          section={section}
          isCollapsed={isCollapsed}
        />
      ))}
    </nav>
  );
};
