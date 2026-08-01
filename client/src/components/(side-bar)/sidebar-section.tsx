"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SidebarItem } from "./sidebar-items";
import type { SidebarSectionProps } from "../../types";

export const SidebarSection: React.FC<SidebarSectionProps> = ({
  section,
  isCollapsed,
}) => {
  const [isExpanded, setIsExpanded] = useState(section.defaultExpanded ?? true);

  const toggleSection = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="px-3">
      {/* Section Header */}
      {section.title && !isCollapsed && (
        <button
          onClick={toggleSection}
          className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-700 transition-colors"
          aria-expanded={isExpanded}
        >
          <span className="font-bold text-blue-800">{section.title}</span>
          {section.collapsible && (
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                isExpanded ? "rotate-0" : "-rotate-90"
              }`}
            />
          )}
        </button>
      )}

      {/* Section Items */}
      {(isExpanded || isCollapsed) && (
        <ul className="space-y-4">
          {section.items.map((item, index) => (
            <SidebarItem
              key={item.id || index}
              item={item}
              isCollapsed={isCollapsed}
            />
          ))}
        </ul>
      )}
    </div>
  );
};
