"use client";

import React from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import FeatherIcon from "@/assets/feather-icon";
import type { SidebarItemProps } from "../../types";

export const SidebarItem: React.FC<SidebarItemProps> = ({
  item,
  isCollapsed,
}) => {
  const pathname = usePathname();
  const isActive =
    pathname === item.href || pathname?.startsWith(item.href + "/");

  const content = (
    <>
      {/* Left indicator bar for active item */}
      {isActive && !isCollapsed && (
        <span className="absolute left-0 top-[20%] bottom-[20%] w-1 bg-cblack rounded-r-full transition-all duration-300" />
      )}

      {item.icon && (
        <FeatherIcon
          icon={item.icon}
          className={`shrink-0 transition-transform duration-200 group-hover:scale-105 ${
            isActive
              ? isCollapsed
                ? "text-white"
                : "text-cblack"
              : "text-gray-500 group-hover:text-cblack"
          }`}
          iconWidth={isCollapsed ? 32 : 24}
          iconHeight={isCollapsed ? 32 : 24}
          iconStrokeWidth={isActive ? 2 : 1.5}
          iconStrokeColor="currentColor"
        />
      )}

      {!isCollapsed && (
        <span className="flex-1 truncate transition-transform duration-200 group-hover:translate-x-0.5">
          {item.label}
        </span>
      )}

      {!isCollapsed && item.badge && (
        <span
          className={`
          px-2 py-0.5 text-xs font-medium rounded-full shrink-0 transition-transform duration-200 group-hover:translate-x-0.5
          ${
            item.badge.variant === "live"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-700"
          }
        `}
        >
          {item.badge.content}
        </span>
      )}

      {!isCollapsed && item.count !== undefined && (
        <span className="text-xs text-gray-500 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          {item.count}
        </span>
      )}
    </>
  );

  const baseClasses = `
    flex items-center gap-3.5 px-4 py-3 rounded-lg text-[17px]
    transition-all duration-200 group relative z-0
    ${isCollapsed ? "justify-center" : ""}
    ${
      isActive
        ? isCollapsed
          ? "bg-cblack text-white font-bold"
          : "text-cblack font-bold"
        : "text-gray-500 hover:text-cblack hover:bg-black/[0.02]"
    }
  `;

  if (item.href) {
    return (
      <li>
        <Link href={item.href} className={baseClasses}>
          {content}
          {isCollapsed && (
            <div
              className={`absolute left-full ml-2 px-3 py-2 text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-md border ${
                isActive
                  ? "bg-cblack text-white border-cblack"
                  : "bg-white text-cblack border-gray-100"
              }`}
            >
              {item.label}
            </div>
          )}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <button onClick={item.onClick} className={baseClasses}>
        {content}
        {isCollapsed && (
          <div
            className={`absolute left-full ml-2 px-3 py-2 text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-md border ${
              isActive
                ? "bg-cblack text-white border-cblack"
                : "bg-white text-cblack border-gray-100"
            }`}
          >
            {item.label}
          </div>
        )}
      </button>
    </li>
  );
};
