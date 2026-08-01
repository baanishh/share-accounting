"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { SidebarNav } from "./sidebar-nav";
import { sidebarConfig } from "../../../config/sidebar-config";
import type { SidebarProps } from "../../types";
import { useWindowSize } from "@/hooks";

export const Sidebar: React.FC<SidebarProps> = ({
  className = "",
  defaultCollapsed = false,
  onCollapse,
}) => {
  const { width } = useWindowSize();
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);

  const handleToggle = () => {
    const newState = !isCollapsed;
    onCollapse?.(newState);
    setIsCollapsed(newState);
  };

  useEffect(() => {
    if (width !== undefined) {
      const shouldCollapse = width < 767;

      setIsCollapsed((prev) =>
        prev !== shouldCollapse ? shouldCollapse : prev,
      );
    }
  }, [width]);

  return (
    <>
      {/* Mobile Overlay */}
      {!isCollapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={handleToggle}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`
          fixed top-0 left-0 h-screen bg-sidebar! border-r border-gray-200 z-50
          transition-all duration-300 ease-in-out
          ${isCollapsed ? "w-16" : "w-72 md:w-56"}
          ${className}
          md:static md:translate-x-0
          ${!isCollapsed ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
        aria-label="Sidebar navigation"
      >
        {/* Floating Toggle Button (Desktop only) */}
        <button
          onClick={handleToggle}
          className="hidden md:flex absolute -right-3.5 top-[70px] w-7 h-7 bg-white border border-gray-200 rounded-full items-center justify-center hover:bg-gray-50 shadow-sm z-50 transition-all cursor-pointer text-gray-500 hover:text-cblack"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>

        <div className="flex flex-col h-full">
          {/* Header Section */}
          <div className="flex items-center justify-between h-24 pt-7 px-4 shrink-0 transition-all duration-300">
            {isCollapsed ? (
              <div className="flex items-center justify-center w-full">
                <div className="relative w-11 h-11 overflow-hidden hover:scale-105 transition-all duration-200">
                  <Image
                    src="/images/logo.png"
                    alt="Logo"
                    fill
                    sizes="44px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-1 animate-in fade-in duration-200">
                <div className="relative w-11 h-11 overflow-hidden shrink-0">
                  <Image
                    src="/images/logo.png"
                    alt="Logo"
                    fill
                    sizes="44px"
                    className="object-contain"
                    priority
                  />
                </div>
                <span className="text-[25px] font-extrabold text-logoblue tracking-tight leading-none whitespace-nowrap">
                  {sidebarConfig.header.title}
                </span>
              </div>
            )}

            {/* Mobile Close Button */}
            {!isCollapsed && (
              <button
                onClick={handleToggle}
                className="md:hidden p-2 rounded-lg hover:bg-black/5 text-gray-500 hover:text-cblack transition-colors"
                aria-label="Close sidebar"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Navigation Content - Scrollable */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            <div className="py-8">
              <SidebarNav
                sections={sidebarConfig.sections}
                isCollapsed={isCollapsed}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Toggle Button */}
      <button
        onClick={handleToggle}
        className="fixed top-[30px] left-5 z-50 md:hidden p-1 transition-colors text-cblack! cursor-pointer"
        aria-label="Toggle sidebar"
      >
        {isCollapsed && <Menu className="w-7 h-7" strokeWidth={2} />}
      </button>
    </>
  );
};
