"use client";

import React, { useState, useRef, useEffect, useId } from "react";
import FeatherIcon from "@/assets/feather-icon";

interface DropDownInputProps {
  isRequired?: boolean;
  options: { key: string; label: string; icon?: string }[];
  selectedKey?: string | string[];
  placeholder?: string;
  label?: string;
  onChange: (key: string) => void;
  activeDropdown?: string | null;
  setActiveDropdown?: (id: string | null) => void;
  endIcon?: React.ReactNode;
  error?: string | number | undefined;
  errorElementId?: string;
  mode?: "single" | "multiple";
  description?: string | React.ReactNode | undefined;
  isDisable?: boolean | undefined;
  initialValue?: string | undefined;
  wrapperClass?: string | undefined;
  showLabel?: boolean | undefined;
  baseClass?: string | undefined;
  triggerClass?: string | undefined;
  listWrapperClass?: string | undefined;
  valueClass?: string | undefined;
  isUnselectable?: boolean | undefined;
}

export default function DropDownInput({
  isRequired = false,
  options,
  selectedKey,
  label = "Select an item",
  onChange,
  setActiveDropdown,
  endIcon,
  error = ``,
  errorElementId,
  mode = "single",
  description,
  isDisable = false,
  initialValue = ``,
  wrapperClass = ``,
  showLabel = true,
  baseClass = ``,
  listWrapperClass = ``,
  triggerClass = ``,
  valueClass = ``,
  isUnselectable = false,
}: DropDownInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);

  const dropdownOptions =
    initialValue !== ""
      ? [{ key: "disabled", label: "Disabled" }, ...options]
      : options;

  const reactId = useId();
  const fieldId = errorElementId?.replace("error-", "") || reactId;

  // Get selected option(s)
  const selectedKeys = selectedKey
    ? typeof selectedKey === "string"
      ? [selectedKey]
      : selectedKey
    : initialValue !== ""
      ? ["disabled"]
      : [];

  const selectedOptions = options.filter((option) =>
    selectedKeys.includes(option.key),
  );

  const selectedOption = selectedOptions[0];

  const hasValue = selectedKeys.length > 0 && selectedKeys[0] !== "disabled";
  const isLabelFloating = isFocused || isOpen || hasValue;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setIsFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => {
    if (isDisable) return;
    setIsOpen(!isOpen);
    setIsFocused(!isOpen);
  };

  const handleOptionClick = (optionKey: string) => {
    if (mode === "single") {
      if (optionKey === "disabled") {
        onChange("disabled");
      } else if (isUnselectable && selectedKeys.includes(optionKey)) {
        // Don't allow unselecting if isUnselectable is true
        return;
      } else {
        onChange(optionKey);
      }
      setIsOpen(false);
      setIsFocused(false);
      if (setActiveDropdown) setActiveDropdown(null);
    } else {
      // Multiple selection mode
      const currentKeys = [...selectedKeys];
      const index = currentKeys.indexOf(optionKey);

      if (index > -1) {
        currentKeys.splice(index, 1);
      } else {
        currentKeys.push(optionKey);
      }

      onChange(currentKeys.join("##00##"));
    }
  };

  const getDisplayValue = () => {
    if (selectedKeys.length === 0 || selectedKeys[0] === "disabled") {
      return "";
    }

    if (mode === "single") {
      return selectedOption?.label || "";
    } else {
      return selectedOptions.map((opt) => opt.label).join(", ");
    }
  };

  return (
    <div className={`w-full relative ${wrapperClass}`} ref={dropdownRef}>
      <div className={`relative ${baseClass}`}>
        {/* Trigger Button */}
        <button
          id={fieldId}
          type="button"
          disabled={isDisable}
          onClick={handleToggle}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className={`
            relative w-full rounded-xl bg-[#F9FBF9] transition-all duration-200
            min-h-[56px] px-3 py-2 text-left
            disabled:cursor-not-allowed disabled:opacity-50
            ${
              error
                ? "border border-warning"
                : isOpen
                  ? "border border-[#898F8A]"
                  : "border border-transparent shadow-none"
            }
            ${triggerClass}
          `}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center flex-1 min-w-0">
              {/* Start Icon */}
              {selectedOption?.icon && hasValue && (
                <div className="shrink-0 mr-2 mt-3">
                  <FeatherIcon
                    icon={selectedOption.icon}
                    iconFillColor={"#191F19"}
                    iconWidth={19}
                    iconHeight={19}
                  />
                </div>
              )}

              {/* Label and Value Container */}
              <div className="relative flex-1 min-w-0">
                {/* Floating Label */}
                {showLabel && (
                  <label
                    className={`
                      absolute left-0 pointer-events-none transition-all duration-200 ease-in-out
                      font-degular-regular tracking-wider
                      ${
                        isLabelFloating
                          ? "top-1 text-sm text-gray-700 scale-100"
                          : "top-1/2 -translate-y-1/2 text-base text-gray-700"
                      }
                    `}
                  >
                    <span className="flex items-center">
                      {label}
                      {isRequired && (
                        <span className="text-red-500 font-inter ml-1">*</span>
                      )}
                    </span>
                  </label>
                )}

                {/* Selected Value */}
                {hasValue && (
                  <div
                    className={`
                      font-regular text-base leading-base tracking-wider text-gray-600
                      ${isLabelFloating ? "mt-5" : ""}
                      truncate
                      ${valueClass}
                    `}
                  >
                    {getDisplayValue()}
                  </div>
                )}
              </div>
            </div>

            {/* End Icons */}
            <div className="flex items-center gap-2 flex-shrink-0 ml-2">
              {endIcon && <div className="text-default-400">{endIcon}</div>}

              {/* Selector Arrow Icon */}
              <div
                className={`text-gray-700 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                <FeatherIcon icon="arrow-down" iconWidth={20} iconHeight={20} />
              </div>
            </div>
          </div>
        </button>

        {/* Dropdown List */}
        {isOpen && (
          <div
            ref={listboxRef}
            role="listbox"
            aria-labelledby={fieldId}
            className={`
              absolute bg-white z-99 w-full mt-2 rounded-xl shadow-lg
              max-h-60 overflow-auto
              ${listWrapperClass}
            `}
          >
            {dropdownOptions.map((option) => {
              const isSelected = selectedKeys.includes(option.key);

              return (
                <div
                  key={option.key}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleOptionClick(option.key)}
                  className={`
                    px-3 py-3 cursor-pointer transition-all duration-150
                    hover:bg-gray-100
                  `}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {option.icon && (
                        <FeatherIcon
                          iconFillColor={"#191F19"}
                          icon={option.icon}
                          iconWidth={19}
                          iconHeight={19}
                        />
                      )}
                      <span
                        className={`
                          font-regular tracking-wider text-sm leading-sm text-gray-700
                          ${option.icon ? "pl-1" : ""}
                        `}
                      >
                        {option.label}
                      </span>
                    </div>

                    {/* Checkmark for selected option */}
                    {isSelected && (
                      <div className="shrink-0">
                        <FeatherIcon
                          icon="check"
                          iconWidth={18}
                          iconHeight={18}
                          iconStrokeColor="#191F19"
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Description */}
      {description && !error && (
        <div className="mt-1 px-3 font-regular text-xs text-gray-300 tracking-wider leading-xs">
          {description}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div
          id={errorElementId}
          className="mt-1 px-3 font-regular text-warning tracking-wider leading-[14.4px] text-xs"
        >
          {error}
        </div>
      )}
    </div>
  );
}
