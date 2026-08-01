"use client";

import { useState, useRef, useEffect } from "react";
import { Button as NUIButton } from "@heroui/react";
import FeatherIcon from "@/assets/feather-icon";

interface FilterDatePickerProps {
  value: string; // "YYYY-MM"
  onChange: (value: string) => void;
}

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function FilterDatePicker({
  value,
  onChange,
}: FilterDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [year, setYear] = useState(new Date().getFullYear());
  const ref = useRef<HTMLDivElement>(null);

  const selectedYear = value ? parseInt(value.split("-")[0]) : null;
  const selectedMonth = value && value.includes("-") ? parseInt(value.split("-")[1]) - 1 : null;

  const formatDisplay = () => {
    if (!value) return "Date";
    const parts = value.split("-");
    if (parts.length === 1) {
      return `All ${parts[0]}`;
    }
    const [y, m] = parts;
    return `${months[parseInt(m) - 1]} ${y}`;
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setIsOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative mob-land:hidden" ref={ref}>
      {/* Trigger */}
      <NUIButton
        variant="bordered"
        className="border-none font-semibold tracking-wider text-sm leading-sm min-w-[68px] text-gray-600 flex justify-center items-center rounded-xl hover:bg-primary bg-primary"
        onPress={() => setIsOpen((p) => !p)}
      >
        <FeatherIcon icon="date-icon" iconWidth={15} />
        <span>{formatDisplay()}</span>
      </NUIButton>

      {/* Popover */}
      {isOpen && (
        <div className="absolute z-50 top-full mt-2 left-0 w-[280px] bg-white shadow-xl rounded-xl border border-gray-100 p-4">
          {/* Year navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => setYear((y) => y - 1)}
              className="p-1 hover:bg-gray-100 rounded-md transition-colors"
            >
              <FeatherIcon
                icon="chevron-left"
                iconWidth={16}
                iconStrokeColor="#000"
              />
            </button>
            <span className="font-semibold text-base text-gray-800">
              {year}
            </span>
            <button
              type="button"
              onClick={() => setYear((y) => y + 1)}
              className="p-1 hover:bg-gray-100 rounded-md transition-colors"
            >
              <FeatherIcon
                icon="chevron-right"
                iconWidth={16}
                iconStrokeColor="#000"
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onChange(`${year}`);
              setIsOpen(false);
            }}
            className={`w-full py-2 rounded-full text-sm font-semibold mb-2 transition-colors ${
              value === `${year}`
                ? "bg-[#10b981] text-white"
                : "text-gray-500 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            All
          </button>

          {/* Month grid */}
          <div className="grid grid-cols-3 gap-y-3 gap-x-2">
            {months.map((month, idx) => {
              const isSelected = selectedYear === year && selectedMonth === idx;
              return (
                <button
                  key={month}
                  type="button"
                  className={`py-2 rounded-full text-sm font-semibold transition-colors ${
                    isSelected
                      ? "bg-[#10b981] text-white"
                      : "text-gray-500 hover:bg-gray-100"
                  }`}
                  onClick={() => {
                    onChange(`${year}-${String(idx + 1).padStart(2, "0")}`);
                    setIsOpen(false);
                  }}
                >
                  {month}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
