"use client";

import FeatherIcon from "@/assets/feather-icon";
import { useState, useRef, useEffect, useId } from "react";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";

interface DatePickerProps {
  wrapperClass?: string;
  selectedDates: { start: string; end: string };
  onChange: (dates: { start: string; end: string }) => void;
  error?: string | undefined | number;
  errorElementId?: string;
  label?: string | undefined;
  description?: string | undefined;
  singleDate?: boolean;
}

export default function DatePicker({
  wrapperClass = "",
  selectedDates,
  onChange,
  error = ``,
  errorElementId,
  label = `Event Date`,
  description = ``,
  singleDate = false,
}: DatePickerProps) {
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const reactId = useId();
  const fieldId = errorElementId?.replace("error-", "") || reactId;

  const [currentMonth, setCurrentMonth] = useState<Date>(new Date(2024, 0, 1));
  const [isClient, setIsClient] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsClient(true);
    setCurrentMonth(new Date());
  }, []);

  const getDefaultDates = () => {
    const today = new Date();
    const tomorrow = new Date(Date.now() + 86400000);
    return { today, tomorrow };
  };

  const { today, tomorrow } = getDefaultDates();
  const startDate = selectedDates.start
    ? new Date(selectedDates.start)
    : isClient
      ? today
      : undefined;
  const endDate = selectedDates.end
    ? new Date(selectedDates.end)
    : isClient
      ? tomorrow
      : undefined;

  const range: DateRange | undefined =
    startDate && endDate ? { from: startDate, to: endDate } : undefined;

  const hasValue = !!(startDate && endDate);
  const isLabelFloating = isFocused || isOpen || hasValue;

  const formatDate = (date: Date) => {
    const year = String(date.getFullYear()).slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${day}/${month}/${year}`;
  };

  const getDisplayValue = () => {
    if (!startDate) return "";
    if (singleDate) return formatDate(startDate);
    if (!endDate) return "";
    return `${formatDate(startDate)} - ${formatDate(endDate)}`;
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    setIsFocused(!isOpen);
  };

  const handleDateSelect = (range: DateRange | undefined) => {
    if (range?.from && range?.to) {
      const formatDateString = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      };
      onChange({
        start: formatDateString(range.from),
        end: formatDateString(range.to),
      });
      setTimeout(() => {
        setIsOpen(false);
        setIsFocused(false);
      }, 300);
    }
  };

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1),
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1),
    );
  };

  const handlePrevYear = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear() - 1, currentMonth.getMonth()),
    );
  };

  const handleNextYear = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear() + 1, currentMonth.getMonth()),
    );
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div className={`w-full relative ${wrapperClass}`} ref={pickerRef}>
      {/* Input Trigger */}
      <div
        className={`
          relative w-full rounded-xl bg-[#F9FBF9] transition-all duration-200
          cursor-pointer min-h-[56px]
          ${
            error
              ? "border border-red-500"
              : isFocused || isOpen
                ? "border border-[#898F8A]"
                : "border border-transparent"
          }
        `}
        onClick={handleToggle}
      >
        <div className="relative flex items-center w-full h-full px-3 py-2">
          <div className="flex-shrink-0 mr-2 mt-1">
            <FeatherIcon
              icon="date-icon"
              iconWidth={20}
              iconHeight={20}
              iconStrokeColor="#898F8A"
            />
          </div>
          <div className="relative flex-1 min-w-0">
            <label
              htmlFor={fieldId}
              className={`
                absolute left-0 pointer-events-none transition-all duration-200 ease-in-out
                font-degular-regular tracking-wider
                after:content-['*'] after:ml-1 after:text-red-500 after:font-inter
                ${
                  isLabelFloating
                    ? "top-1 text-sm text-gray-700 scale-100"
                    : "top-1/2 -translate-y-1/2 text-base text-gray-700"
                }
              `}
            >
              {label}
            </label>
            {hasValue && (
              <div
                className={`
                  font-regular text-base leading-base tracking-wider text-gray-700
                  ${isLabelFloating ? "mt-5" : ""}
                `}
              >
                {getDisplayValue()}
              </div>
            )}
            <input
              id={fieldId}
              type="text"
              className="sr-only"
              value={getDisplayValue()}
              readOnly
              aria-label={label}
            />
          </div>
        </div>
      </div>

      {/* Date Picker Popover — full width on mobile, capped on sm+ */}
      {isOpen && (
        <div className="absolute z-50 mt-2 left-0 w-full sm:max-w-[320px] bg-white shadow-xl rounded-xl overflow-auto border border-gray-100">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 px-3 py-3">
            <div className="flex items-center justify-between">
              {/* Year Navigation */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handlePrevYear}
                  className="p-1.5 hover:bg-gray-100 rounded-md transition-colors"
                  aria-label="Previous Year"
                >
                  <FeatherIcon
                    icon="chevrons-left"
                    iconWidth={16}
                    iconHeight={16}
                    iconStrokeColor="#000000"
                  />
                </button>
                <span className="font-semibold text-sm text-gray-700 min-w-[44px] text-center">
                  {currentMonth.getFullYear()}
                </span>
                <button
                  type="button"
                  onClick={handleNextYear}
                  className="p-1.5 hover:bg-gray-100 rounded-md transition-colors"
                  aria-label="Next Year"
                >
                  <FeatherIcon
                    icon="chevrons-right"
                    iconWidth={16}
                    iconHeight={16}
                    iconStrokeColor="#000000"
                  />
                </button>
              </div>

              {/* Month Navigation */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  className="p-1.5 hover:bg-gray-100 rounded-md transition-colors"
                  aria-label="Previous Month"
                >
                  <FeatherIcon
                    icon="chevron-left"
                    iconWidth={16}
                    iconHeight={16}
                    iconStrokeColor="#000000"
                  />
                </button>
                <span className="font-semibold text-sm text-gray-700 min-w-[80px] text-center">
                  {monthNames[currentMonth.getMonth()]}
                </span>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  className="p-1.5 hover:bg-gray-100 rounded-md transition-colors"
                  aria-label="Next Month"
                >
                  <FeatherIcon
                    icon="chevron-right"
                    iconWidth={16}
                    iconHeight={16}
                    iconStrokeColor="#000000"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Calendar */}
          <div className="p-2 sm:p-4">
            <style jsx global>{`
              .rdp {
                --rdp-cell-size: 36px;
                --rdp-accent-color: #10b981;
                --rdp-background-color: #e8f5e9;
                margin: 0;
                padding: 0;
                width: 100%;
              }

              .rdp-caption_label,
              .rdp-month_grid {
                color: #616161;
              }

              .rdp-day.rdp-today {
                color: #ff0000;
                font-weight: 700;
              }

              .rdp-months {
                justify-content: center;
                width: 100%;
              }

              .rdp-month {
                margin: 0;
                width: 100%;
              }

              .rdp-caption {
                display: none;
              }

              .rdp-nav {
                display: none;
              }

              .rdp-table {
                margin: 0;
                border-collapse: separate;
                border-spacing: 2px;
                width: 100%;
                table-layout: fixed;
              }

              .rdp-head_cell {
                font-family: inherit;
                font-weight: 700;
                color: #000000;
                font-size: 11px;
                padding: 6px 0;
                text-align: center;
                text-transform: uppercase;
              }

              .rdp-cell {
                padding: 1px;
              }

              .rdp-button {
                width: 100%;
                height: 100%;
                border: none;
                background: transparent;
                cursor: pointer;
                font-family: inherit;
                font-size: 13px;
                color: #000000;
                border-radius: 6px;
                transition: all 0.15s;
                padding: 6px 2px;
                font-weight: 600;
              }

              .rdp-button:hover:not(:disabled) {
                background: #f3f4f6;
              }

              .rdp-day_today {
                background: #e5e7eb;
                font-weight: 700;
                color: #000000;
              }

              .rdp-day_selected {
                background: transparent !important;
                color: #10b981 !important;
                font-weight: 700;
              }

              .rdp-day_selected.rdp-day_range_start,
              .rdp-day_selected.rdp-day_range_end {
                background: #10b981 !important;
                color: white !important;
                border-radius: 6px !important;
                font-weight: 700;
              }

              .rdp-day_selected.rdp-day_range_middle {
                background: #e8f5e9 !important;
                color: #000000 !important;
                border-radius: 0 !important;
                font-weight: 700;
              }

              .rdp-day_disabled {
                opacity: 0.25;
                cursor: not-allowed;
                color: #9ca3af;
              }

              .rdp-day_outside {
                opacity: 0.3;
                color: #000000;
              }
            `}</style>

            {singleDate ? (
              <DayPicker
                mode="single"
                selected={startDate}
                onSelect={(date) => {
                  if (date) {
                    const fmt = (d: Date) =>
                      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
                    onChange({ start: fmt(date), end: fmt(date) });
                    setTimeout(() => {
                      setIsOpen(false);
                      setIsFocused(false);
                    }, 300);
                  }
                }}
                month={currentMonth}
                onMonthChange={setCurrentMonth}
                numberOfMonths={1}
                showOutsideDays={true}
              />
            ) : (
              <DayPicker
                mode="range"
                selected={range}
                onSelect={handleDateSelect}
                month={currentMonth}
                onMonthChange={setCurrentMonth}
                numberOfMonths={1}
                showOutsideDays={true}
              />
            )}
          </div>
        </div>
      )}

      {/* Description */}
      {description && !error && (
        <div className="mt-1 px-3 font-degular-regular tracking-wider text-xs text-gray-300">
          {description}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div
          id={errorElementId}
          className="mt-1 px-3 font-regular tracking-wider text-warning leading-[14.4px] text-xs text-red-500"
        >
          {error}
        </div>
      )}
    </div>
  );
}
