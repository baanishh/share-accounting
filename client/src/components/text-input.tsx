"use client";

import FeatherIcon from "@/assets/feather-icon";
import React, { useState, useId } from "react";

export default function TextInputBox({
  errorElementId,
  type = "text",
  value = "",
  label,
  isRequired = false,
  onChangeValue,
  description,
  onBlurValue,
  error = ``,
  inputClass = ``,
  isDisable = false,
  baseClass = ``,
  maxContent,
  showLabel = true,
  wrapperClass = ``,
  startIcon = ``,
  inputWrapperClass = ``,
  labelClass = ``,
  labelWrapperClass = ``,
  errorMessageClass = ``,
  autoFillTextColor = `#898F8A`,
  inputRef,
  customStartIcon,
  endContent,
}: {
  errorElementId?: string;
  type?: "text" | "password" | "number";
  value?: string | undefined;
  label: string | "label";
  isRequired?: boolean | undefined;
  onChangeValue?: (value: string) => void;
  description?: string | React.ReactNode | undefined;
  onBlurValue?: (value: string) => void;
  error?: string | number | undefined;
  inputClass?: string | undefined;
  isDisable?: boolean | undefined;
  baseClass?: string | undefined;
  maxContent?: number | undefined;
  showLabel?: boolean | undefined;
  wrapperClass?: string | undefined;
  startIcon?: string | undefined;
  inputWrapperClass?: string | undefined;
  labelClass?: string | undefined;
  labelWrapperClass?: string | undefined;
  errorMessageClass?: string | undefined;
  autoFillTextColor?: string | undefined;
  inputRef?: React.RefObject<HTMLInputElement>;
  customStartIcon?: React.ReactNode | undefined;
  endContent?: React.ReactNode | undefined;
}) {
  const [isFocused, setIsFocused] = useState(false);

  const reactId = useId();
  const inputId = errorElementId?.replace("error-", "") || reactId;

  const hasValue = value && value.length > 0;
  const isLabelFloating = isFocused || hasValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    if (maxContent && newValue.length > maxContent) return;

    if (onChangeValue) {
      onChangeValue(newValue);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    if (onBlurValue) {
      onBlurValue(e.target.value);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  return (
    <div className={`w-full py-2 ${baseClass} ${wrapperClass}`}>
      <div className="relative w-full">
        {/* Input Wrapper */}
        <div
          className={`
            relative py-1 w-full rounded-xl bg-[#F9FBF9]  transition-all duration-200
            ${
              error
                ? "border border-red-500"
                : isFocused
                  ? "border border-[#898F8A]"
                  : "border-0"
            }
            ${inputWrapperClass}
          `}
        >
          <div className="relative flex items-center w-full">
            {/* Start Icon */}
            {startIcon && (
              <div className="flex-shrink-0 pl-3">
                <FeatherIcon
                  icon={startIcon}
                  iconWidth={20}
                  iconHeight={20}
                  parentClass={"[&_svg]:h-9 [&_svg]:!min-w-5"}
                  iconStrokeColor={"#898F8A"}
                />
              </div>
            )}
            {customStartIcon && (
              <div className="flex-shrink-0 pl-3">{customStartIcon}</div>
            )}

            {/* Input Field */}
            <div className="relative flex-1">
              <input
                ref={inputRef}
                id={inputId}
                type={type}
                autoComplete={type === "password" ? "off" : "on"}
                value={value}
                onChange={handleChange}
                onBlur={handleBlur}
                onFocus={handleFocus}
                disabled={isDisable}
                className={`
                  w-full h-full px-3 py-4 bg-transparent border-none outline-none
                  text-gray-600 text-base leading-base tracking-wider font-regular
                  disabled:cursor-not-allowed disabled:opacity-50
                  ${isLabelFloating ? "pt-6 pb-2" : ""}
                  ${inputClass}
                `}
              />

              {/* Floating Label */}
              {showLabel && (
                <label
                  htmlFor={inputId}
                  className={`
                    absolute left-3 pointer-events-none transition-all duration-200 ease-in-out
                    font-regular tracking-wider
                    ${
                      isLabelFloating
                        ? "top-1 text-sm text-gray-700"
                        : "top-1/2 -translate-y-1/2 text-base text-gray-700"
                    }
                    ${labelClass}
                  `}
                >
                  <span className={`flex ${labelWrapperClass}`}>
                    {label}
                    {isRequired && (
                      <span className="text-red-500 font-inter ml-1">*</span>
                    )}
                  </span>
                </label>
              )}
            </div>

            {/* End Content */}
            {endContent && (
              <div className="flex-shrink-0 pr-3">{endContent}</div>
            )}
          </div>
        </div>

        {/* Description */}
        {description && !error && (
          <div className="mt-1 px-3 font-regular tracking-wider text-xs text-gray-300">
            {description}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div
            id={errorElementId}
            className={`mt-1 px-3 font-regular tracking-wider text-xs leading-xs text-red-500 ${errorMessageClass}`}
          >
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
