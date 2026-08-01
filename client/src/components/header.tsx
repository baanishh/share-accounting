"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { sidebarConfig } from "../../config/sidebar-config";
import TitleBlock from "./title-block";
import { getUsername, removeToken } from "@/utils/cookies";
import { LogOut } from "lucide-react";
import CommonModal from "./modal";
import { Button } from "@heroui/react";
import FeatherIcon from "@/assets/feather-icon";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [username, setUsername] = useState<string>("");
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  useEffect(() => {
    const name = getUsername();
    if (name) {
      setUsername(name);
    }
  }, []);

  const handleLogout = () => {
    removeToken();
    setIsLogoutModalOpen(false);
    router.push("/login");
  };

  const getInitials = (name: string) => {
    if (!name) return "U";
    const cleaned = name.trim();
    const parts = cleaned.split(/\s+/);
    if (parts.length >= 2) {
      const first = parts[0]?.[0] || "";
      const last = parts[parts.length - 1]?.[0] || "";
      return (first + last).toUpperCase();
    }
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2).toUpperCase();
    }
    return cleaned.toUpperCase();
  };

  const getPageTitle = () => {
    const matchedItem = sidebarConfig.sections
      .flatMap((section) => section.items)
      .find((item) => {
        if (item.href === "/") {
          return pathname === "/";
        }
        return pathname === item.href || pathname?.startsWith(item.href + "/");
      });

    if (matchedItem) {
      return matchedItem.label;
    }

    if (!pathname || pathname === "/") return "Dashboard";
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return "Dashboard";

    return segments[0]
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const initials = getInitials(username);

  const modalBody = (
    <div className="flex flex-col gap-3">
      <p className="text-gray-900 font-bold tracking-wider text-base">
        Are you sure want to logout
      </p>
    </div>
  );

  const modalFooter = (
    <div className="w-full flex items-center gap-3">
      <Button
        color="danger"
        variant="light"
        onPress={() => setIsLogoutModalOpen(false)}
        className="w-full font-semibold text-base leading-base tracking-wider text-black rounded-xl"
      >
        Cancel
      </Button>
      <Button
        color="success"
        onPress={handleLogout}
        className="w-full font-semibold text-base leading-base tracking-wider text-white bg-logoblue rounded-xl"
      >
        Logout
      </Button>
    </div>
  );

  return (
    <header className="h-22 border-b border-gray-200 flex items-center justify-between px-6 shrink-0 sticky top-0 z-10">
      <TitleBlock
        title={getPageTitle()}
        titleClass="text-3xl pl-10"
        subtitleClass="text-xs hidden text-white mt-0!"
      />

      <div className="flex items-center gap-4">
        {username ? (
          <div className="flex items-center gap-3">
            {/* Name and Logout on the left side of the avatar */}
            <div className="flex flex-col items-end">
              <span className="text-sm font-semibold text-gray-700 capitalize">
                {username}
              </span>
              <button
                onClick={() => setIsLogoutModalOpen(true)}
                className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-red-500 transition-colors duration-150 cursor-pointer mt-0.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>

            {/* Profile Logo Avatar on the right */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1a3a8f] to-[#3b82f6] text-white flex items-center justify-center font-bold text-sm shadow-md border-2 border-white select-none">
              {initials}
            </div>
          </div>
        ) : (
          /* Loading skeleton to prevent layout shift */
          <div className="flex items-center gap-3 animate-pulse">
            <div className="flex flex-col items-end gap-1.5">
              <div className="h-4 w-20 bg-gray-200 rounded"></div>
              <div className="h-3 w-12 bg-gray-200 rounded"></div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-200"></div>
          </div>
        )}
      </div>

      <CommonModal
        modalBody={modalBody}
        headerDetails={{
          title: "Logout",
          icon: (
            <FeatherIcon
              icon="logout"
              iconWidth={24}
              iconHeight={24}
              iconFillColor="#17AA5C"
            />
          ),
        }}
        modalFooter={modalFooter}
        isOpen={isLogoutModalOpen}
        onOpenChange={setIsLogoutModalOpen}
        headerIconClass="hidden"
      />
    </header>
  );
}
