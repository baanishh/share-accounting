"use client";

import { CSSProperties, useEffect, useState } from "react";

import * as feather from "feather-icons";
import { generateRandomString } from "@/utils/funtion";

const FeatherIcon = ({
  icon = "",
  fIconColor = "white",
  iconFillColor = "none",
  iconStrokeColor = "currentColor",
  iconStrokeWidth = 2,
  iconWidth = 24,
  iconHeight = 24,
  iconStyle = "",
  className = "",
  parentClass = "",
  parentStyles = {},
}: {
  icon: string | feather.FeatherIconNames;
  fIconColor?: string | undefined;
  iconFillColor?: string | undefined;
  iconStrokeColor?: string | undefined;
  iconStrokeWidth?: number | undefined;
  iconWidth?: number | undefined;
  iconHeight?: number | undefined;
  iconStyle?: string | undefined;
  className?: string | undefined;
  parentClass?: string | undefined;
  parentStyles?: CSSProperties;
}) => {
  const [client, setClient] = useState(false);
  const [randomId, setRandomId] = useState("");

  useEffect(() => {
    setClient(true);
  }, []);

  useEffect(() => {
    setRandomId(generateRandomString());
  }, [client]);

  switch (icon) {
    // using icons

    case "mail-icon-tenant":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            width="14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </div>
      );

    case "phone-icon-tenant":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.13 6.13l.96-.9a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </div>
      );

    case "breif-case-icon-tenant":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="7" width="20" height="14" rx="2" />
            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            <line x1="12" y1="12" x2="12" y2="12" />
            <path d="M8 12h8" />
          </svg>
        </div>
      );

    case "search-icon-tenant":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
      );

    case "xi-icon-tenant":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </div>
      );

    case "user-icon-tenant":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="mb-4 opacity-40"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        </div>
      );

    case "unit-checked-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="6.5" fill="#3b82f6" />
            <path
              d="M4 7l2 2 4-4"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "unit-blue-selection-checked-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 6l3 3 5-5"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "unit-search-close-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </div>
      );

    case "facilities-cross":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </div>
      );

    case "facilities-cross":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth={iconStrokeWidth}
            strokeLinecap="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </div>
      );

    case "facilities-plus":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M12 4v16m8-8H4" />
          </svg>
        </div>
      );

    case "facilities-tick":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth={iconStrokeWidth}
            strokeLinecap="round"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      );

    case "create-contract-tick":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      );

    case "eye-open-login":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
            />
          </svg>
        </div>
      );

    case "eye-close-login":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
        </div>
      );

    case "sidebar-dashboard":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconWidth}
            height={iconHeight}
            color="currentColor"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          >
            <path d="M9.75 3h-4c-.698 0-1.047 0-1.33.086A2 2 0 0 0 3.085 4.42C3 4.703 3 5.052 3 5.75s0 1.047.086 1.33A2 2 0 0 0 4.42 8.415c.284.086.633.086 1.331.086h4c.698 0 1.047 0 1.33-.086a2 2 0 0 0 1.334-1.333c.086-.284.086-.633.086-1.331s0-1.047-.086-1.33a2 2 0 0 0-1.333-1.334C10.797 3 10.448 3 9.75 3ZM21 9.75v-4c0-.698 0-1.047-.086-1.33a2 2 0 0 0-1.333-1.334C19.297 3 18.948 3 18.25 3s-1.047 0-1.33.086a2 2 0 0 0-1.334 1.333c-.086.284-.086.633-.086 1.331v4c0 .698 0 1.047.086 1.33a2 2 0 0 0 1.333 1.334c.284.086.633.086 1.331.086s1.047 0 1.33-.086a2 2 0 0 0 1.334-1.333C21 10.797 21 10.448 21 9.75Zm-4.08 11.164c.283.086.632.086 1.33.086s1.047 0 1.33-.086a2 2 0 0 0 1.334-1.333c.086-.284.086-.633.086-1.331s0-1.047-.086-1.33a2 2 0 0 0-1.333-1.334c-.284-.086-.633-.086-1.331-.086s-1.047 0-1.33.086a2 2 0 0 0-1.334 1.333c-.086.284-.086.633-.086 1.331s0 1.047.086 1.33a2 2 0 0 0 1.333 1.334ZM8.5 11.5H7c-1.886 0-2.828 0-3.414.586S3 13.614 3 15.5V17c0 1.886 0 2.828.586 3.414S5.114 21 7 21h1.5c1.886 0 2.828 0 3.414-.586S12.5 18.886 12.5 17v-1.5c0-1.886 0-2.828-.586-3.414S10.386 11.5 8.5 11.5Z" />
          </svg>
        </div>
      );

    case "sidebar-property":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconWidth}
            height={iconHeight}
            color="currentColor"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          >
            <path d="M12 2H6c-2.482 0-3 .518-3 3v17h12V5c0-2.482-.518-3-3-3Zm6 6h-3v14h6V11c0-2.482-.518-3-3-3Z" />
            <path d="M8 6h2M8 9h2m-2 3h2" strokeLinecap="round" />
            <path d="M11.5 22v-4c0-.943 0-1.414-.293-1.707S10.443 16 9.5 16h-1c-.943 0-1.414 0-1.707.293S6.5 17.057 6.5 18v4" />
          </svg>
        </div>
      );

    case "sidebar-tenant":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconWidth}
            height={iconHeight}
            color="currentColor"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          >
            <path d="m14.5 16.5 3.716 1.118a4.07 4.07 0 0 1 2.76 2.892c.136.536-.327.99-.882.99H3.906c-.555 0-1.018-.454-.882-.99a4.07 4.07 0 0 1 2.76-2.892L9.5 16.5v-1.938c-1.78-1.393-3-3.062-3-6.645 0-3.59 1.955-5.417 4.992-5.417 2.151 0 3.047 1 3.047 1 2.538 0 2.961 2.097 2.961 4.417 0 3.583-1.22 5.252-3 6.645z" />
          </svg>
        </div>
      );

    case "sidebar-payment":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconWidth}
            height={iconHeight}
            color="currentColor"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2.017 14C4.217 14 6 15.783 6 17.983M6 4.017C6 6.217 4.217 8 2.017 8M18 4.017C18 6.197 19.769 7.97 21.942 8" />
            <path d="M22 11v-1c0-2.828 0-4.243-.879-5.121C20.243 4 18.828 4 16 4H8c-2.828 0-4.243 0-5.121.879C2 5.757 2 7.172 2 10v2c0 2.828 0 4.243.879 5.121C3.757 18 5.172 18 8 18h3" />
            <path d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0m-1 7s1 0 2 2c0 0 3.177-5 6-6" />
          </svg>
        </div>
      );

    case "sidebar-contract":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconWidth}
            height={iconHeight}
            color="currentColor"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path
              d="M22 6.75h-2.789c-.601 0-.902 0-1.185-.086s-.534-.252-1.034-.586c-.75-.5-1.606-1.07-2.031-1.2-.425-.128-.876-.128-1.778-.128-1.226 0-2.016 0-2.568.228-.55.229-.984.662-1.852 1.53L8 7.27c-.195.196-.293.294-.353.39a1 1 0 0 0 .062 1.149c.07.089.178.176.393.349.796.64 1.943.576 2.664-.149L12 7.768h1l6 6.036a1.43 1.43 0 0 1 0 2.011 1.41 1.41 0 0 1-2 0l-.5-.502m-3-3.018 3 3.018m0 0a1.43 1.43 0 0 1 0 2.011 1.41 1.41 0 0 1-2 0l-1-1.006m0 0a1.43 1.43 0 0 1 0 2.012 1.41 1.41 0 0 1-2 0L10 16.821m3.5-.503-2-2m-2 2 .5.503m0 0a1.43 1.43 0 0 1 0 2.012 1.41 1.41 0 0 1-2 0l-2.824-2.882c-.58-.592-.87-.889-1.242-1.045-.371-.156-.786-.156-1.615-.156H2"
              strokeLinejoin="round"
            />
            <path d="M22 14.75h-2.5m-11-8H2" />
          </svg>
        </div>
      );

    case "sidebar-expense":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconWidth}
            height={iconHeight}
            color="currentColor"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth="1.5"
          >
            <path d="M20.016 2C18.903 2 18 4.686 18 8h2.016c.972 0 1.457 0 1.758-.335.3-.336.248-.778.144-1.661C21.64 3.67 20.894 2 20.016 2Z" />
            <path
              d="M18 8.054v10.592c0 1.511 0 2.267-.462 2.565-.755.486-1.922-.534-2.509-.904-.485-.306-.727-.458-.996-.467-.291-.01-.538.137-1.062.467l-1.911 1.205c-.516.325-.773.488-1.06.488s-.545-.163-1.06-.488l-1.91-1.205c-.486-.306-.728-.458-.997-.467-.291-.01-.538.137-1.062.467-.587.37-1.754 1.39-2.51.904C2 20.913 2 20.158 2 18.646V8.054c0-2.854 0-4.28.879-5.167C3.757 2 5.172 2 8 2h12M6 6h8m-6 4H6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12.5 10.875c-.828 0-1.5.588-1.5 1.313 0 .724.672 1.312 1.5 1.312s1.5.588 1.5 1.313c0 .724-.672 1.312-1.5 1.312m0-5.25c.653 0 1.209.365 1.415.875m-1.415-.875V10m0 6.125c-.653 0-1.209-.365-1.415-.875m1.415.875V17"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "analytics-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconWidth}
            height={iconHeight}
            color="currentColor"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12.892 2.81 8.596 6.785A1.347 1.347 0 0 1 20.653 12H20v3.5c0 2.828 0 4.243-.879 5.121-.878.879-2.293.879-5.121.879h-4c-2.828 0-4.243 0-5.121-.879C4 19.743 4 18.328 4 15.5V12h-.653a1.347 1.347 0 0 1-.835-2.405l8.596-6.785a1.44 1.44 0 0 1 1.784 0" />
            <path d="M14.5 21.5V17c0-.935 0-1.402-.201-1.75a1.5 1.5 0 0 0-.549-.549c-.348-.201-.815-.201-1.75-.201s-1.402 0-1.75.201a1.5 1.5 0 0 0-.549.549c-.201.348-.201.815-.201 1.75v4.5" />
          </svg>
        </div>
      );

    case "add-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconWidth}
            height={iconHeight}
            color="currentColor"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12.001 5v14.002m7.001-7H5" />
          </svg>
        </div>
      );

    case "create-contract":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconWidth}
            height={iconHeight}
            color="currentColor"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 12v2.545c0 3.245 0 4.867.886 5.966a4 4 0 0 0 .603.603C6.59 22 8.211 22 11.456 22c.705 0 1.058 0 1.381-.113q.1-.037.197-.082c.31-.148.559-.398 1.058-.896l4.736-4.737c.579-.578.867-.867 1.02-1.235.152-.367.152-.776.152-1.593V10c0-3.772 0-5.657-1.172-6.829-1.059-1.06-2.701-1.16-5.793-1.17M13 21.5V21c0-2.829 0-4.243.879-5.122C14.757 15 16.172 15 19 15h.5M12 6H4m4-4v8" />
          </svg>
        </div>
      );

    // --------------------------------------------------------------------------------------------------------------------------
    case "home":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m7.5 18.333.002-3.335c0-.775 0-1.163.127-1.47.17-.408.494-.732.903-.901.306-.127.693-.127 1.469-.127s1.164 0 1.47.127c.408.169.733.494.902.902.127.306.127.694.127 1.47v3.334"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
            />
            <path
              d="m5.907 3.969-.833.65C3.81 5.606 3.178 6.1 2.839 6.794 2.5 7.49 2.5 8.294 2.5 9.9v1.743c0 3.154 0 4.73.976 5.71.977.98 2.548.98 5.69.98h1.667c3.143 0 4.714 0 5.69-.98.977-.98.977-2.556.977-5.71V9.9c0-1.607 0-2.41-.339-3.106s-.97-1.188-2.235-2.175l-.833-.65C12.127 2.434 11.143 1.667 10 1.667c-1.144 0-2.127.767-4.093 2.302Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "wallet":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.333 11.667a1.25 1.25 0 1 0 2.5 0 1.25 1.25 0 0 0-2.5 0Zm2.417-5q.083-.405.083-.834a4.167 4.167 0 1 0-8.25.833"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
            />
            <path
              d="M5.833 6.661h7.5c2.357 0 3.536 0 4.268.733.732.732.732 1.911.732 4.27v1.667c0 2.358 0 3.537-.732 4.27s-1.91.733-4.268.733h-5c-3.142 0-4.714 0-5.69-.977s-.976-2.55-.976-5.693V9.996c0-3.144 0-4.716.976-5.693.786-.786 1.957-.94 4.024-.97h1.666"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    case "calendar":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 1.6665V3.33317M5 1.6665V3.33317"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8.33333 14.1668L8.33333 11.1228C8.33333 10.9631 8.21938 10.8335 8.07882 10.8335H7.5M11.3581 14.1668L12.4868 11.1245C12.5396 10.9822 12.4273 10.8335 12.2673 10.8335H10.8333"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M2.08325 10.2027C2.08325 6.57162 2.08325 4.75607 3.12669 3.62803C4.17012 2.5 5.84949 2.5 9.20825 2.5H10.7916C14.1503 2.5 15.8298 2.5 16.8732 3.62803C17.9166 4.75607 17.9166 6.57162 17.9166 10.2027V10.6307C17.9166 14.2617 17.9166 16.0773 16.8732 17.2053C15.8298 18.3333 14.1503 18.3333 10.7916 18.3333H9.20825C5.84949 18.3333 4.17012 18.3333 3.12669 17.2053C2.08325 16.0773 2.08325 14.2617 2.08325 10.6307V10.2027Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5 6.6665H15"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "form":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconHeight}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill={iconFillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.083 10c0-3.732 0-5.598 1.16-6.757 1.159-1.16 3.025-1.16 6.757-1.16s5.598 0 6.757 1.16c1.16 1.16 1.16 3.025 1.16 6.757s0 5.598-1.16 6.758c-1.16 1.159-3.025 1.159-6.757 1.159s-5.598 0-6.757-1.16c-1.16-1.159-1.16-3.025-1.16-6.757Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
            />
            <path
              d="M9.167 5.834h5m-8.334 0h.834M5.833 10h.834m-.834 4.167h.834M9.167 10h5m-5 4.167h5"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    case "ticket-filled":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18.333 7.399c-.055-1.285-.212-2.122-.65-2.783a3.9 3.9 0 0 0-.924-.979c-.972-.72-2.343-.72-5.086-.72H8.328c-2.743 0-4.115 0-5.087.72-.36.267-.672.598-.924.979-.438.661-.594 1.498-.65 2.783-.01.22.18.387.387.387 1.155 0 2.091.991 2.091 2.214s-.936 2.213-2.09 2.213c-.208 0-.397.168-.388.388.056 1.285.212 2.121.65 2.783.252.38.565.712.924.979.972.72 2.344.72 5.087.72h3.345c2.743 0 4.114 0 5.086-.72.36-.267.673-.598.925-.979.437-.662.594-1.498.65-2.783z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M10.833 10h3.334M7.5 13.334h6.667"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "report":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.833 14.167v-3.333M10 14.167V5.834m4.167 8.333v-5"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M2.083 10c0-3.732 0-5.598 1.16-6.757 1.159-1.16 3.025-1.16 6.757-1.16s5.598 0 6.757 1.16c1.16 1.16 1.16 3.025 1.16 6.757s0 5.598-1.16 6.758c-1.16 1.159-3.025 1.159-6.757 1.159s-5.598 0-6.757-1.16c-1.16-1.159-1.16-3.025-1.16-6.757Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "settings-outlined":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m17.765 5.951-.412-.714c-.31-.54-.466-.81-.731-.917-.265-.108-.564-.023-1.163.147l-1.016.287a1.66 1.66 0 0 1-1.133-.142l-.28-.161c-.3-.192-.53-.475-.657-.807l-.278-.831c-.183-.55-.275-.825-.493-.982s-.507-.158-1.085-.158h-.93c-.578 0-.867 0-1.085.158-.218.157-.31.432-.493.982l-.278.831a1.67 1.67 0 0 1-.657.807l-.28.161c-.35.18-.75.23-1.132.142l-1.017-.287c-.599-.17-.898-.255-1.163-.147s-.42.378-.731.917l-.411.714c-.292.506-.438.76-.41 1.029.029.27.224.486.614.92l.86.96c.21.267.359.73.359 1.147 0 .416-.15.88-.36 1.145l-.859.961c-.39.434-.585.651-.614.92-.028.27.118.523.41 1.029l.41.714c.312.54.467.81.732.917.265.108.564.023 1.163-.147l1.017-.286a1.66 1.66 0 0 1 1.132.14l.28.163c.3.191.53.474.657.806l.278.831c.183.55.275.825.493.983.218.157.507.157 1.085.157h.93c.578 0 .867 0 1.085-.157.218-.158.31-.433.493-.983l.278-.83c.127-.333.357-.616.657-.807l.28-.162c.35-.18.75-.23 1.133-.141l1.016.286c.599.17.898.255 1.163.147.265-.107.42-.377.731-.917l.412-.714c.291-.506.437-.76.409-1.028-.029-.27-.224-.487-.614-.921l-.86-.96c-.21-.267-.359-.73-.359-1.146 0-.417.15-.88.36-1.146l.859-.96c.39-.435.585-.652.614-.921.028-.27-.118-.523-.41-1.029Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M12.933 10A2.917 2.917 0 1 1 7.1 10a2.917 2.917 0 0 1 5.833 0Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
            />
          </svg>
        </div>
      );

    case "settings-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M6.5 14.965c.183.131.379.18.565.202h1.87a1.16 1.16 0 0 0 .565-.202c.183-.132.292-.302.37-.472.071-.152.429-1.219.429-1.219s.175-.295.318-.39c.282-.184.566-.224.751-.184 0 0 1.254.353 1.431.38.197.032.413.036.636-.054s.374-.243.494-.403l.959-1.655c.075-.172.13-.367.107-.592a1.16 1.16 0 0 0-.229-.558c-.098-.138-.927-1.06-1.07-1.22 0 0-.173-.265-.173-.598 0-.39.173-.599.173-.599s.972-1.081 1.07-1.219c.11-.153.205-.333.229-.558a1.16 1.16 0 0 0-.107-.592c-.068-.156-.96-1.655-.96-1.655a1.16 1.16 0 0 0-.493-.403 1.16 1.16 0 0 0-.636-.055c-.177.028-1.211.319-1.43.381 0 0-.354.077-.752-.184a.84.84 0 0 1-.318-.39s-.358-1.067-.428-1.22a1.16 1.16 0 0 0-.37-.47 1.16 1.16 0 0 0-.566-.203h-1.87a1.16 1.16 0 0 0-.565.202 1.16 1.16 0 0 0-.37.472c-.071.152-.429 1.219-.429 1.219a.84.84 0 0 1-.318.39c-.398.26-.751.184-.751.184-.22-.062-1.254-.353-1.432-.38a1.16 1.16 0 0 0-.635.054c-.223.09-.374.243-.494.403 0 0-.891 1.5-.959 1.655-.075.172-.13.367-.106.592.023.225.118.405.228.558.098.138 1.07 1.22 1.07 1.22s.173.208.173.598c0 .333-.173.599-.173.599-.143.159-.972 1.08-1.07 1.219-.11.153-.205.332-.228.558-.024.225.031.42.106.592l.96 1.655c.119.16.27.312.493.403.223.09.438.086.635.055.178-.028 1.432-.381 1.432-.381.185-.04.47 0 .751.184.143.095.318.39.318.39s.358 1.067.428 1.22c.08.17.188.339.37.47m1.513-4.632a2.333 2.333 0 1 0 0-4.666 2.333 2.333 0 0 0 0 4.666"
              fill="#fff"
            />
          </svg>
        </div>
      );

    case "headset":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.167 9.837c0-.288 0-.432.043-.56.126-.373.458-.518.791-.67.374-.17.561-.255.746-.27.21-.017.422.028.601.13.239.133.405.387.575.594.787.955 1.18 1.432 1.323 1.959a2.45 2.45 0 0 1 0 1.294c-.21.768-.872 1.412-1.363 2.007-.25.305-.376.457-.535.546-.18.101-.39.147-.6.13-.186-.015-.373-.1-.747-.27-.333-.152-.665-.297-.79-.67-.044-.129-.044-.273-.044-.56zm-8.334 0c0-.362-.01-.688-.303-.943-.107-.093-.248-.158-.53-.286-.375-.17-.562-.256-.747-.27-.556-.046-.855.334-1.176.723-.786.955-1.18 1.432-1.323 1.959a2.45 2.45 0 0 0 0 1.294c.21.768.872 1.412 1.363 2.008.31.375.605.718 1.136.675.185-.015.372-.1.746-.27.283-.13.424-.194.531-.287.293-.255.303-.58.303-.943z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
            />
            <path
              d="M16.667 8.75V7.5c0-3.222-2.985-5.833-6.667-5.833S3.333 4.278 3.333 7.5v1.25m13.334 5.834c0 3.75-3.334 3.75-6.667 3.75"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "arrow-up":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 12.5s-3.683-5-5-5-5 5-5 5"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "arrow-down":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 7.5s-3.682 5-5 5-5-5-5-5"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "warning":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M.833 8a7.167 7.167 0 1 1 14.334 0A7.167 7.167 0 0 1 .833 8M8 5c.368 0 .667.298.667.667v2.666a.667.667 0 1 1-1.334 0V5.667C7.333 5.298 7.632 5 8 5m0 4.667A.667.667 0 1 0 8 11h.006a.667.667 0 0 0 0-1.333z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "warning-triangle":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 25 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M14.505 21.875h-4.01c-4.823 0-7.235 0-8.124-1.569s.345-3.648 2.812-7.808l2.005-3.38c2.37-3.995 3.555-5.993 5.312-5.993s2.942 1.998 5.312 5.993l2.005 3.38c2.467 4.16 3.7 6.24 2.812 7.808-.89 1.569-3.3 1.569-8.124 1.569"
              fill="#e83f5b"
            />
            <path
              d="M14.505 21.875h-4.01c-4.823 0-7.235 0-8.124-1.569s.345-3.648 2.812-7.808l2.005-3.38c2.37-3.995 3.555-5.993 5.312-5.993s2.942 1.998 5.312 5.993l2.005 3.38c2.467 4.16 3.7 6.24 2.812 7.808-.89 1.569-3.3 1.569-8.124 1.569M12.5 9.375v4.688"
              stroke="#e83f5b"
              strokeWidth="1.563"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12.5 17.7v.01"
              stroke="#e83f5b"
              strokeWidth="1.875"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "information-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M12.057 1.75c2.19 0 3.912 0 5.255.18 1.377.186 2.469.573 3.327 1.43.858.86 1.245 1.951 1.43 3.328.181 1.343.181 3.064.181 5.255v.114c0 2.19 0 3.912-.18 5.255-.186 1.377-.573 2.469-1.43 3.327-.86.858-1.951 1.245-3.328 1.43-1.343.181-3.064.181-5.255.181h-.114c-2.19 0-3.912 0-5.255-.18-1.377-.186-2.469-.573-3.327-1.43-.858-.86-1.245-1.951-1.43-3.328-.181-1.343-.181-3.064-.181-5.255v-.114c0-2.19 0-3.912.18-5.255.186-1.377.573-2.469 1.43-3.327.86-.858 1.951-1.245 3.328-1.43 1.343-.181 3.064-.181 5.255-.181z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.682 10.527c.247.034.589.122.879.412s.379.632.412.88c.027.204.027.442.027.642V16.5a1 1 0 1 1-2 0v-4a1 1 0 1 1 0-2h.04c.2 0 .437 0 .642.027M11 7.5c0-.552.446-1 .995-1h.01c.55 0 .995.448.995 1s-.446 1-.995 1h-.01a1 1 0 0 1-.995-1"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "sidebar":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 22 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.833 11c0-3.437 0-5.156.876-6.36.282-.39.624-.732 1.014-1.015 1.204-.875 2.923-.875 6.36-.875h1.834c3.437 0 5.156 0 6.36.875.39.283.732.625 1.014 1.014.876 1.205.876 2.924.876 6.361s0 5.156-.876 6.36c-.282.39-.625.732-1.014 1.015-1.204.875-2.923.875-6.36.875h-1.834c-3.437 0-5.156 0-6.36-.875a4.6 4.6 0 0 1-1.014-1.014c-.876-1.205-.876-2.924-.876-6.361Zm6.875-7.792v15.584"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M4.583 6.417h1.375m-1.375 3.666h1.375m9.625-.916-1.124.969c-.473.407-.709.61-.709.864 0 .253.236.457.709.864l1.124.97"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "search":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 22 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m16.042 16.042 4.125 4.125"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18.333 10.083a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "cmd-k":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M15.679 11.986c-.902 0-1.632.73-1.632 1.632v1.632h1.632a1.632 1.632 0 1 0 0-3.264m-3.139 1.632a3.138 3.138 0 1 1 3.139 3.138h-1.632v3.265h1.632a3.138 3.138 0 1 1-3.139 3.138v-1.633H9.276v1.634a3.138 3.138 0 1 1-3.138-3.138H7.77v-3.266H6.138a3.138 3.138 0 1 1 3.138-3.138v1.632h3.264zm-3.264 3.138v3.264h3.264v-3.264zm4.77 4.771v1.632a1.632 1.632 0 1 0 1.633-1.632zm-9.54 1.633c0-.9.73-1.631 1.632-1.631H7.77v1.631a1.632 1.632 0 1 1-3.264 0m0-9.542a1.632 1.632 0 1 1 3.264 0v1.632H6.138c-.901 0-1.632-.73-1.632-1.632"
              fill={iconFillColor}
            />
            <path
              d="M23.759 10.533v15.714h-1.942V10.533zm8.84 0-6.085 7.328-3.42 3.81-.321-2.223 2.575-3.044 4.918-5.871zm-1.87 15.714-5.422-7.663 1.157-1.651 6.578 9.314z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "notification":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 22 22"
            fill={iconFillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.729 10.533c-.068 1.28.01 2.642-1.134 3.5a2.11 2.11 0 0 0-.845 1.69c0 .915.717 1.694 1.65 1.694h13.2c.933 0 1.65-.779 1.65-1.694 0-.665-.313-1.291-.845-1.69-1.144-.858-1.066-2.22-1.134-3.5a6.28 6.28 0 0 0-12.542 0"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9.625 2.865c0 .759.616 1.718 1.375 1.718.76 0 1.375-.959 1.375-1.718 0-.76-.616-1.032-1.375-1.032-.76 0-1.375.272-1.375 1.032Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
            />
            <path
              d="M13.75 17.417a2.75 2.75 0 1 1-5.5 0"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "settings-fill":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              fillRule="evenodd"
              clipRule="evenodd"
              d="m15.618 4.714.37.642c.262.455.394.683.368.926-.025.242-.2.437-.552.828l-.774.865c-.188.239-.323.656-.323 1.03 0 .376.134.793.323 1.032l.774.865c.351.39.527.586.552.828s-.106.47-.368.926l-.37.642c-.28.486-.42.729-.658.826s-.508.02-1.046-.133l-.916-.258a1.5 1.5 0 0 0-1.019.128l-.252.145c-.27.173-.477.427-.591.726l-.25.748c-.165.495-.248.743-.444.884s-.456.142-.977.142h-.836c-.52 0-.781 0-.977-.142-.196-.141-.279-.389-.443-.884l-.25-.748a1.5 1.5 0 0 0-.592-.726l-.253-.145a1.5 1.5 0 0 0-1.019-.128l-.915.258c-.538.153-.808.23-1.046.133s-.378-.34-.658-.826l-.37-.642c-.263-.456-.394-.684-.369-.926s.202-.438.553-.828l.773-.865c.19-.24.323-.656.323-1.031s-.134-.792-.323-1.031L2.29 7.11c-.351-.39-.527-.586-.553-.828-.025-.243.106-.47.369-.926l.37-.642c.28-.486.42-.73.658-.826.238-.097.508-.02 1.046.132l.915.258c.344.08.705.034 1.02-.127l.252-.146a1.5 1.5 0 0 0 .591-.725l.25-.748c.165-.495.248-.743.444-.885.196-.141.456-.141.977-.141h.836c.52 0 .781 0 .977.141.196.142.278.39.443.885l.25.748a1.5 1.5 0 0 0 .592.725l.252.146c.315.161.675.206 1.02.127l.915-.258c.538-.153.808-.229 1.046-.132s.378.34.658.826m-6.603 6.911a2.625 2.625 0 1 0 0-5.25 2.625 2.625 0 0 0 0 5.25"
              fill={iconFillColor}
            />
            <path
              d="m15.988 5.356-.37-.642c-.28-.486-.42-.73-.658-.826-.238-.097-.508-.02-1.046.132l-.916.258c-.344.08-.704.034-1.019-.127l-.252-.146a1.5 1.5 0 0 1-.591-.725l-.25-.748c-.165-.495-.248-.743-.444-.885-.196-.141-.456-.141-.977-.141h-.836c-.52 0-.781 0-.977.141-.196.142-.279.39-.443.885l-.25.748a1.5 1.5 0 0 1-.592.725l-.253.146a1.5 1.5 0 0 1-1.019.127L4.18 4.02c-.538-.153-.808-.229-1.046-.132s-.378.34-.658.826l-.37.642c-.263.455-.394.683-.369.926.026.242.202.437.553.828l.773.865c.19.239.323.656.323 1.03 0 .376-.134.793-.323 1.032l-.773.865c-.351.39-.527.586-.553.828-.025.242.106.47.369.926l.37.642c.28.486.42.729.658.826s.508.02 1.046-.133l.915-.258a1.5 1.5 0 0 1 1.02.128l.252.145a1.5 1.5 0 0 1 .591.726l.25.748c.165.495.248.743.444.884s.456.142.977.142h.836c.52 0 .781 0 .977-.142.196-.141.278-.389.443-.884l.25-.748c.115-.299.322-.553.592-.726l.252-.145a1.5 1.5 0 0 1 1.02-.128l.915.258c.538.153.808.23 1.046.133s.378-.34.658-.826l.37-.642c.262-.456.394-.684.368-.926-.025-.242-.2-.438-.552-.828l-.774-.865c-.188-.24-.323-.656-.323-1.031s.135-.792.323-1.031l.774-.865c.351-.39.527-.586.552-.828.026-.243-.106-.47-.368-.926Z"
              stroke={iconStrokeColor}
              strokeWidth="1.125"
              strokeLinecap="round"
            />
            <path
              d="M11.64 9a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
              stroke={iconStrokeColor}
              strokeWidth="1.125"
            />
          </svg>
        </div>
      );
    case "ink-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.075 2.249A.75.75 0 0 1 8.327 3c-1.381.002-2.363.022-3.108.143-.724.117-1.142.317-1.45.625-.332.332-.54.792-.652 1.628C3.002 6.254 3 7.388 3 9s.002 2.746.117 3.603c.112.836.32 1.297.652 1.628.332.332.792.54 1.628.652C6.254 14.998 7.388 15 9 15s2.746-.002 3.604-.117c.836-.112 1.296-.32 1.628-.652.308-.308.508-.726.625-1.45.12-.745.14-1.726.143-3.107a.75.75 0 1 1 1.5.002c-.003 1.356-.019 2.46-.162 3.345-.147.906-.438 1.663-1.046 2.27-.657.658-1.486.944-2.488 1.079-.97.13-2.204.13-3.748.13h-.111c-1.544 0-2.78 0-3.748-.13-1.002-.135-1.832-.421-2.489-1.078s-.943-1.487-1.078-2.489c-.13-.969-.13-2.204-.13-3.748v-.11c0-1.545 0-2.78.13-3.749.135-1.002.421-1.831 1.078-2.488.608-.608 1.365-.9 2.271-1.046.884-.143 1.989-.16 3.345-.162a.75.75 0 0 1 .751.749"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M15.227 1.589c-.785-.14-2.097-.083-2.756-.044-.87.05-1.226 1.092-.637 1.682l.939.938-2.048 2.032a.8.8 0 0 0-.113.143L7.72 9.218a.75.75 0 1 0 1.058 1.063l2.974-2.96.046-.042 2.051-2.036.924.923c.589.59 1.63.233 1.681-.637.039-.659.095-1.97-.043-2.755a1.46 1.46 0 0 0-.366-.743l-.006-.007a1.46 1.46 0 0 0-.813-.435"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "headset-solid":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M14.128 6.192c.297-.024.6.04.861.187.188.106.329.247.43.364.056.064.132.16.187.23.342.415.692.842.897 1.134.212.3.373.588.462.912.13.48.13.982 0 1.462-.123.447-.37.833-.615 1.154-.149.195-.329.404-.488.588-.087.1-.21.247-.276.326-.18.22-.36.439-.597.572-.262.147-.564.21-.862.186-.268-.021-.636-.19-.908-.314-.267-.12-.77-.344-.963-.912-.07-.207-.069-.427-.068-.633V8.052c0-.206-.002-.427.068-.633.192-.568.696-.793.963-.912.272-.125.64-.293.909-.315m-10.256 0c-.298-.024-.6.04-.861.187a1.7 1.7 0 0 0-.43.364c-.056.064-.132.16-.187.23-.342.415-.692.842-.897 1.134-.212.3-.373.588-.462.912-.13.48-.13.982 0 1.462.123.447.37.833.615 1.154.149.195.329.404.488.588.087.1.21.247.276.326.18.22.36.439.597.572.262.147.563.21.861.186.269-.021.637-.19.909-.314.267-.12.77-.344.963-.912.07-.207.069-.427.068-.633V8.052c0-.206.001-.427-.068-.633-.192-.568-.696-.793-.963-.912-.272-.125-.64-.293-.909-.315"
              fill={iconFillColor}
            />
            <path
              d="M13.5 13.12v.231c0 .764-.843 1.65-2.25 1.65h-1.5a.75.75 0 0 0 0 1.5h1.5c1.906 0 3.75-1.262 3.75-3.15v-.235l-.01.006a1.5 1.5 0 0 1-.862.187c-.184-.015-.414-.098-.628-.19M4.521 6.39C4.736 4.571 6.561 3 9.001 3c2.438 0 4.263 1.571 4.478 3.39.22-.094.46-.182.649-.198.296-.024.597.04.858.185C14.766 3.562 12.067 1.5 9 1.5S3.235 3.562 3.015 6.377c.26-.146.561-.209.858-.185.19.016.428.104.648.198"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "logout":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M2.25 8.372v1.256c0 .943 0 1.414.082 1.833.447 2.28 2.31 3.297 4.456 3.902.892.252 1.338.377 1.699.386 1.55.038 2.708-1.141 2.763-2.53V4.78c-.055-1.389-1.213-2.568-2.763-2.53-.361.009-.807.134-1.699.386-2.146.605-4.009 1.623-4.456 3.902-.082.419-.082.89-.082 1.833"
              fill={iconFillColor}
            />
            <path
              d="M11.25 13.219c-.055 1.389-1.213 2.568-2.763 2.53-.361-.009-.807-.135-1.699-.386-2.146-.605-4.009-1.623-4.456-3.902-.082-.419-.082-.89-.082-1.833V8.372c0-.943 0-1.414.082-1.833.447-2.28 2.31-3.297 4.456-3.902.892-.252 1.338-.377 1.699-.386 1.55-.038 2.708 1.141 2.763 2.53"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M15.75 9H7.5m8.25 0c0-.525-1.496-1.506-1.875-1.875M15.75 9c0 .525-1.496 1.506-1.875 1.875"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "arrow-left":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.5 5.5s-5 3.682-5 5 5 5 5 5"
              stroke={iconStrokeColor}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "save-note":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M17 1.25a5.75 5.75 0 1 0 0 11.5 5.75 5.75 0 0 0 0-11.5m2.25 4.957a.75.75 0 0 0-.5-1.414c-.483.171-.93.49-1.309.823-.386.339-.745.73-1.046 1.091q-.22.264-.402.505a2 2 0 0 0-.264-.21l-.006-.004c-.158-.106-.37-.248-.723-.248a.75.75 0 0 0-.116 1.491l.012.008c.056.037.228.176.433.587a.75.75 0 0 0 1.304.066c.163-.23.643-.91.914-1.234.271-.326.575-.654.883-.924.316-.277.597-.458.82-.537"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.582 1.25a7.25 7.25 0 0 0 8.168 11.955v.854c0 1.836 0 3.294-.163 4.436-.168 1.18-.522 2.132-1.312 2.879-.785.74-1.775 1.068-3.004 1.224-1.2.152-2.737.152-4.688.152h-1.166c-1.951 0-3.488 0-4.688-.152-1.23-.156-2.22-.484-3.003-1.224-.79-.747-1.145-1.699-1.313-2.88-.163-1.141-.163-2.6-.163-4.435V9.941c0-1.836 0-3.294.163-4.436.168-1.18.522-2.132 1.313-2.879.784-.74 1.774-1.068 3.003-1.224 1.2-.152 2.737-.152 4.688-.152zM5 13a1 1 0 0 1 1-1h3.108a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1m1 3a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "upload":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 41 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m5.965 23.333.39 1.105c1.517 4.297 2.275 6.446 4.005 7.67 1.731 1.225 4.01 1.225 8.568 1.225h4.074c4.558 0 6.837 0 8.567-1.224 1.73-1.225 2.49-3.374 4.006-7.671l.39-1.105"
              stroke={iconStrokeColor}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M20.965 6.667v16.666m0-16.666c-1.168 0-3.348 3.324-4.167 4.166m4.167-4.166c1.167 0 3.347 3.324 4.166 4.166"
              stroke={iconStrokeColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "crop-frame":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 530 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 41C1 22.144 1 12.716 6.858 6.858S22.144 1 41 1h448c18.856 0 28.284 0 34.142 5.858S529 22.144 529 41v219c0 18.856 0 28.284-5.858 34.142S507.856 300 489 300H41c-18.856 0-28.284 0-34.142-5.858S1 278.856 1 260z"
              fill="#fff"
              fillOpacity=".15"
            />
            <path
              d="M1 101V41C1 22.144 1 12.716 6.858 6.858S22.144 1 41 1h60m428 100V41c0-18.856 0-28.284-5.858-34.142S507.856 1 489 1h-60m100 198v60c0 18.856 0 28.284-5.858 34.142S507.856 299 489 299h-60M1 199v60c0 18.856 0 28.284 5.858 34.142S22.144 299 41 299h60"
              stroke="#191F19"
              strokeWidth="2"
            />
          </svg>
        </div>
      );
    case "gallery":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M14.282 2.5h.186c2.72 0 4.889 0 6.589.229 1.755.236 3.197.736 4.338 1.876 1.14 1.14 1.64 2.583 1.877 4.338.228 1.7.228 3.869.228 6.589v.186c0 2.72 0 4.888-.229 6.589-.236 1.755-.736 3.197-1.876 4.338-1.14 1.14-2.583 1.64-4.338 1.877-1.7.228-3.869.228-6.589.228h-.186c-2.72 0-4.888 0-6.589-.229-1.755-.236-3.197-.736-4.338-1.876-1.14-1.14-1.64-2.583-1.876-4.338-.23-1.7-.229-3.869-.229-6.589v-.186c0-2.72 0-4.888.229-6.589.236-1.755.736-3.197 1.876-4.338 1.14-1.14 2.583-1.64 4.338-1.876 1.7-.229 3.869-.229 6.589-.229M8.027 5.206c-1.479.199-2.305.568-2.904 1.167-.599.598-.968 1.425-1.167 2.904-.203 1.514-.206 3.514-.206 6.348s.003 4.834.206 6.349c.199 1.478.568 2.305 1.167 2.903.598.599 1.425.968 2.904 1.167 1.514.203 3.514.206 6.348.206s4.834-.003 6.349-.206c1.478-.199 2.305-.568 2.903-1.167.599-.598.968-1.425 1.167-2.903.203-1.515.206-3.515.206-6.349s-.003-4.834-.206-6.348c-.199-1.479-.568-2.305-1.167-2.904-.598-.599-1.425-.968-2.903-1.167C19.209 5.003 17.209 5 14.375 5s-4.834.003-6.348.206"
              fill={iconFillColor}
            />
            <path
              d="M22.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M4.83 16.566c3.517-.072 6.954 1.024 9.7 3.104 2.536 1.922 4.333 4.57 5.114 7.543a.938.938 0 0 1-.87 1.175c-1.248.05-2.701.05-4.383.05h-.088c-2.738 0-4.889 0-6.568-.226-1.72-.232-3.086-.715-4.159-1.788-.932-.933-1.424-2.076-1.689-3.496-.259-1.39-.312-3.113-.324-5.253a.94.94 0 0 1 .802-.934q1.225-.177 2.466-.175m13.38 4.007c-.286-.335-.174-.86.246-.995a10.6 10.6 0 0 1 3.279-.515c1.645-.002 3.268.396 4.823 1.163a.94.94 0 0 1 .52.91c-.17 2.267-.608 3.992-1.904 5.288-.977.978-2.198 1.466-3.71 1.72.116-.456.117-.94-.006-1.407a15.56 15.56 0 0 0-3.247-6.164"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "file":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 31 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m26.003 9.65-6.562-6.563a.94.94 0 0 0-.664-.275H7.527a1.875 1.875 0 0 0-1.875 1.876v20.625a1.875 1.875 0 0 0 1.875 1.875h16.875a1.875 1.875 0 0 0 1.875-1.875v-15a.94.94 0 0 0-.274-.664m-7.226.662V5.157l5.157 5.157z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "cross":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 21 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16.8 4.167 5.132 15.833m0-11.666L16.8 15.833"
              stroke={iconStrokeColor}
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "file-check":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.625.781a3.594 3.594 0 1 0 0 7.188 3.594 3.594 0 0 0 0-7.188m1.406 3.098a.469.469 0 0 0-.312-.883c-.302.106-.582.306-.818.514a6 6 0 0 0-.654.682q-.138.166-.252.315a1.3 1.3 0 0 0-.165-.131l-.003-.002a.75.75 0 0 0-.452-.155.469.469 0 0 0-.073.932l.008.005c.035.023.142.11.27.366a.469.469 0 0 0 .816.042c.101-.144.401-.569.57-.771.17-.204.36-.41.553-.578.197-.173.373-.286.512-.336"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.864.782a4.531 4.531 0 0 0 5.105 7.472v.533c0 1.147 0 2.058-.102 2.772-.105.738-.327 1.333-.82 1.8-.49.462-1.11.667-1.878.765-.75.095-1.71.095-2.93.095H6.51c-1.219 0-2.18 0-2.93-.095-.768-.098-1.386-.303-1.877-.765-.493-.467-.715-1.062-.82-1.8C.78 10.845.78 9.934.78 8.787V6.213c0-1.147 0-2.058.102-2.772.105-.738.327-1.333.82-1.8.49-.462 1.11-.667 1.878-.764C4.33.78 5.29.78 6.51.78h1.353M3.125 8.125c0-.345.28-.625.625-.625h1.943a.625.625 0 1 1 0 1.25H3.75a.625.625 0 0 1-.625-.625M3.75 10a.625.625 0 1 0 0 1.25h5a.625.625 0 1 0 0-1.25z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "link-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.937 1.875c-2.28.004-3.475.06-4.238.824-.824.823-.824 2.15-.824 4.8 0 2.653 0 3.978.824 4.802.823.824 2.149.824 4.8.824s3.977 0 4.8-.824c.764-.763.82-1.958.824-4.239m-.276-5.877L6.905 8.162m5.942-5.977c-.308-.31-2.388-.28-2.828-.274m2.828.274c.31.31.28 2.392.274 2.832"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "add-square-fill":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".3"
              d="M12.057 1.75c2.19 0 3.912 0 5.255.18 1.377.186 2.469.573 3.327 1.43.858.86 1.245 1.951 1.43 3.328.181 1.343.181 3.064.181 5.255v.114c0 2.19 0 3.912-.18 5.255-.186 1.377-.573 2.469-1.43 3.327-.86.858-1.951 1.245-3.328 1.43-1.343.181-3.064.181-5.255.181h-.114c-2.19 0-3.912 0-5.255-.18-1.377-.186-2.469-.573-3.327-1.43-.858-.86-1.245-1.951-1.43-3.328-.181-1.343-.181-3.064-.181-5.255v-.114c0-2.19 0-3.912.18-5.255.186-1.377.573-2.469 1.43-3.327.86-.858 1.951-1.245 3.328-1.43 1.343-.181 3.064-.181 5.255-.181z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 7a1 1 0 0 1 1 1v3h3a1 1 0 1 1 0 2h-3v3a1 1 0 1 1-2 0v-3H8a1 1 0 1 1 0-2h3V8a1 1 0 0 1 1-1"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "add-stroke":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8.5 6.167v5.666M11.332 9H5.666"
              stroke="#455245"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M1.771 9c0-3.172 0-4.758.986-5.744.985-.985 2.571-.985 5.744-.985s4.758 0 5.743.985c.986.986.986 2.572.986 5.744s0 4.758-.986 5.744c-.985.985-2.571.985-5.743.985s-4.759 0-5.744-.985C1.77 13.758 1.77 12.172 1.77 9Z"
              stroke="#455245"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      );

    case "star-stroke":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m9.724 2.94 1.246 2.513c.17.35.624.686 1.006.75l2.26.379c1.444.242 1.784 1.3.743 2.342l-1.756 1.77c-.298.3-.46.88-.369 1.293l.503 2.193c.397 1.735-.517 2.406-2.04 1.5L9.2 14.414c-.383-.228-1.013-.228-1.403 0L5.68 15.68c-1.516.907-2.437.229-2.04-1.5l.503-2.192c.092-.414-.071-.992-.369-1.292L2.018 8.924c-1.034-1.043-.701-2.1.744-2.342l2.259-.379c.375-.064.829-.4.999-.75L7.266 2.94c.68-1.364 1.785-1.364 2.458 0"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "star-solid":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.996 1.25c1.05 0 1.876.793 2.403 1.862l1.763 3.553c.053.11.18.265.37.407s.377.22.5.24l3.189.534c1.152.194 2.118.758 2.431 1.742.313.982-.146 2.004-.974 2.834h-.001l-2.478 2.499a1.3 1.3 0 0 0-.277.528 1.3 1.3 0 0 0-.044.604v.002l.71 3.09c.294 1.287.196 2.562-.71 3.23-.911.668-2.155.372-3.286-.301l-2.99-1.785c-.125-.075-.34-.136-.6-.136s-.48.06-.613.138l-.002.001-2.984 1.781c-1.129.676-2.371.967-3.282.297-.907-.667-1.009-1.94-.714-3.225l.709-3.09v-.002a1.3 1.3 0 0 0-.043-.604 1.3 1.3 0 0 0-.277-.528l-2.48-2.5c-.823-.83-1.28-1.85-.97-2.832.312-.984 1.275-1.55 2.428-1.743l3.187-.534h.001c.117-.02.3-.097.49-.24.19-.141.318-.297.371-.407l.003-.005 1.76-3.549V3.11c.533-1.069 1.362-1.86 2.41-1.86"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "copy-stroke":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.375 11.125c0-2.003 0-3.005.622-3.628.623-.622 1.625-.622 3.628-.622h.708c2.004 0 3.005 0 3.628.622.622.623.622 1.625.622 3.628v.708c0 2.004 0 3.005-.622 3.628-.623.622-1.624.622-3.628.622h-.708c-2.003 0-3.005 0-3.628-.622-.622-.623-.622-1.624-.622-3.628z"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12.042 6.875c-.002-2.095-.034-3.18-.643-3.922a3 3 0 0 0-.393-.393c-.784-.643-1.948-.643-4.277-.643-2.328 0-3.493 0-4.276.643q-.216.178-.393.393c-.643.783-.643 1.948-.643 4.276 0 2.329 0 3.493.643 4.277q.178.215.393.393c.743.61 1.827.64 3.922.643"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "copy-filled":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M16.055 8.25c1.367 0 2.47 0 3.337.117.9.12 1.658.38 2.26.981.602.602.86 1.36.982 2.26.116.867.116 1.97.116 3.337v1.11c0 1.367 0 2.47-.116 3.337-.122.9-.38 1.658-.982 2.26s-1.36.86-2.26.982c-.867.116-1.97.116-3.337.116h-1.11c-1.367 0-2.47 0-3.337-.116-.9-.122-1.658-.38-2.26-.982s-.86-1.36-.981-2.26c-.117-.867-.117-1.97-.117-3.337v-1.11c0-1.367 0-2.47.117-3.337.12-.9.38-1.658.981-2.26.602-.602 1.36-.86 2.26-.981.867-.117 1.97-.117 3.337-.117z"
              fill={iconFillColor}
            />
            <path
              d="M6.75 14.857c0-1.294 0-2.481.13-3.449.143-1.065.48-2.193 1.408-3.12.927-.928 2.054-1.265 3.12-1.408.968-.13 2.155-.13 3.449-.13h2.236c.296 0 .444 0 .533-.096s.078-.24.057-.528q-.027-.375-.072-.71c-.13-.96-.388-1.758-.94-2.43a5 5 0 0 0-.658-.658c-.709-.582-1.557-.837-2.588-.96-1.005-.118-2.274-.118-3.876-.118H9.45c-1.602 0-2.872 0-3.876.119-1.03.122-1.88.377-2.588.96a5 5 0 0 0-.659.658c-.582.709-.837 1.557-.96 2.588C1.25 6.58 1.25 7.85 1.25 9.451v.098c0 1.602 0 2.872.119 3.876.122 1.03.377 1.88.96 2.588q.296.361.658.659c.672.551 1.469.81 2.428.94q.335.044.71.071c.29.021.433.032.53-.057.095-.089.095-.237.095-.533z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "copy-solid":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.125 9.875c0-1.768 0-2.652.55-3.2.548-.55 1.432-.55 3.2-.55h.625c1.768 0 2.652 0 3.2.55.55.548.55 1.432.55 3.2v.625c0 1.768 0 2.652-.55 3.2-.548.55-1.432.55-3.2.55h-.625c-1.768 0-2.652 0-3.2-.55-.55-.548-.55-1.432-.55-3.2z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.125 6.125c-.002-1.848-.03-2.805-.568-3.461a2.5 2.5 0 0 0-.346-.347C9.52 1.75 8.492 1.75 6.437 1.75s-3.082 0-3.773.567a2.5 2.5 0 0 0-.347.347c-.567.691-.567 1.719-.567 3.774s0 3.082.567 3.773a2.5 2.5 0 0 0 .347.346c.656.538 1.613.566 3.461.568"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "edit-stroke":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={iconWidth}
            height={iconHeight}
            color="currentColor"
            fill={iconFillColor}
            stroke={iconStrokeColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3.782 16.31 3 21l4.69-.782a3.96 3.96 0 0 0 2.151-1.106L20.42 8.532a1.98 1.98 0 0 0 0-2.8L18.269 3.58a1.98 1.98 0 0 0-2.802 0L4.888 14.16a3.96 3.96 0 0 0-1.106 2.15M14 6l4 4" />
          </svg>
        </div>
      );

    case "edit-solid":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.748 21.75a1 1 0 0 1 1-1h8a1 1 0 1 1 0 2h-8a1 1 0 0 1-1-1"
              fill={iconFillColor}
            />
            <path
              d="M19.053 1.737a3.86 3.86 0 0 0-3.85.057c-.377.224-.724.557-1.161 1.021-.186.197-.28.296-.277.418.002.121.098.218.292.412l6.391 6.391c.198.198.297.297.42.297.125 0 .223-.097.419-.291.42-.418.726-.756.933-1.12a4.04 4.04 0 0 0 .056-3.893c-.27-.508-.725-.973-1.406-1.668l-.184-.188c-.678-.693-1.134-1.159-1.633-1.436"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M18.984 12.263c.207-.2.31-.3.312-.425 0-.126-.1-.228-.304-.431l-6.258-6.258c-.208-.208-.312-.312-.44-.31-.127.003-.227.111-.426.327l-7.725 8.37c-1.12 1.214-1.807 1.957-2.209 2.882-.401.923-.48 1.939-.61 3.6v.003c0 .003-.085 1.093-.072 1.33.015.267.079.592.327.874.25.284.567.386.834.43.232.04 1.276.066 1.278.066 1.897.05 3.07.081 4.148-.34 1.077-.42 1.928-1.24 3.31-2.571z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "disable-edit":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            opacity="0.2"
          >
            <path
              d="m11.634 3.762.702-.701a1.488 1.488 0 0 1 2.103 2.103l-.7.702m-2.105-2.104L6.917 8.479a2.8 2.8 0 0 0-.737 1.303l-.513 2.051 2.051-.513a2.8 2.8 0 0 0 1.303-.737l4.717-4.717m-2.104-2.104 2.104 2.104"
              stroke={iconStrokeColor}
              strokeLinejoin="round"
            />
            <path
              d="M13.458 10.063c0 2.328 0 3.492-.643 4.276a3 3 0 0 1-.393.393c-.783.643-1.948.643-4.276.643h-.354c-2.672 0-4.007 0-4.837-.83s-.83-2.165-.83-4.837v-.354c0-2.328 0-3.493.643-4.276q.178-.216.393-.393c.784-.643 1.948-.643 4.277-.643"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "edit-filled":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="m19.395 8.636-4.03-4.031-6.13 6.129a4.7 4.7 0 0 0-1.239 2.188l-.724 2.896a.75.75 0 0 0 .91.91l2.896-.724a4.7 4.7 0 0 0 2.188-1.24z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.452 4.25h.062a.972.972 0 0 1 0 1.944c-1.622 0-2.753.002-3.616.104-.842.1-1.301.283-1.637.558a3 3 0 0 0-.405.405c-.275.336-.458.795-.558 1.637-.102.863-.104 1.994-.104 3.616V13c0 1.86.003 3.159.134 4.138.128.95.362 1.454.72 1.813.36.36.863.593 1.814.72.98.133 2.277.135 4.138.135h.486c1.622 0 2.753-.002 3.616-.104.842-.1 1.301-.283 1.637-.559q.222-.181.404-.404c.276-.336.46-.795.559-1.637.102-.863.103-1.994.103-3.616a.972.972 0 0 1 1.945 0v.062c0 1.546 0 2.792-.117 3.782-.121 1.026-.38 1.903-.986 2.643a5 5 0 0 1-.674.674c-.74.607-1.617.865-2.643.986-.99.117-2.237.117-3.782.117h-.62c-1.772 0-3.2 0-4.325-.151-1.166-.157-2.149-.492-2.93-1.273-.78-.78-1.115-1.762-1.272-2.93-.151-1.123-.151-2.552-.151-4.325v-.619c0-1.546 0-2.792.117-3.782.121-1.026.38-1.903.986-2.643q.304-.37.674-.674c.74-.607 1.617-.865 2.643-.986.99-.117 2.237-.117 3.782-.117"
              fill={iconFillColor}
            />
            <path
              d="M20.915 3.085a2.85 2.85 0 0 0-4.03 0l-.46.46 4.03 4.03.46-.46a2.85 2.85 0 0 0 0-4.03"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "pencil-edit":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m10.656 2.878.619-.619a1.313 1.313 0 0 1 1.856 1.857l-.619.618m-1.856-1.856L6.494 7.04a2.5 2.5 0 0 0-.65 1.15L5.39 10l1.81-.453a2.5 2.5 0 0 0 1.15-.65l4.161-4.163m-1.856-1.856 1.856 1.856"
              stroke={iconStrokeColor}
              strokeWidth="1.063"
              strokeLinejoin="round"
            />
            <path
              d="M12.266 8.438c0 2.054 0 3.082-.568 3.773a2.5 2.5 0 0 1-.346.346c-.692.568-1.72.568-3.774.568h-.312c-2.357 0-3.536 0-4.268-.732s-.732-1.911-.732-4.268v-.312c0-2.055 0-3.083.567-3.774a2.5 2.5 0 0 1 .347-.347c.691-.567 1.718-.567 3.773-.567"
              stroke={iconStrokeColor}
              strokeWidth="1.063"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "eye-open-stroke":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.26 8.324c.216.302.323.453.323.676s-.107.374-.323.676c-.967 1.357-3.438 4.282-6.76 4.282s-5.793-2.925-6.76-4.282c-.216-.302-.323-.453-.323-.676s.107-.374.323-.676c.967-1.357 3.439-4.282 6.76-4.282 3.322 0 5.793 2.925 6.76 4.282Z"
              stroke={iconStrokeColor}
            />
            <path
              d="M10.625 9a2.125 2.125 0 1 0-4.25 0 2.125 2.125 0 0 0 4.25 0Z"
              stroke={iconStrokeColor}
            />
          </svg>
        </div>
      );

    case "close-eye":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19.5 9s-3 4.5-7.5 4.5S4.5 9 4.5 9"
              stroke={iconStrokeColor}
              strokeWidth="1.125"
              strokeLinecap="round"
            />
            <path
              d="M14.25 13.125 15.375 15M18 11.25l1.5 1.5m-15 0 1.5-1.5m3.75 1.875L8.625 15"
              stroke={iconStrokeColor}
              strokeWidth="1.125"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "green-eye-filled":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M12 4.25c-2.57 0-4.774 1.131-6.48 2.463S2.551 9.62 1.845 10.61l-.053.074c-.253.352-.542.754-.542 1.316s.289.964.542 1.316l.053.074c.706.99 1.968 2.564 3.675 3.897S9.43 19.75 12 19.75s4.774-1.131 6.48-2.463 2.969-2.907 3.675-3.896l.053-.075c.253-.352.542-.754.542-1.316s-.289-.964-.542-1.316l-.053-.074c-.706-.99-1.968-2.564-3.675-3.897S14.57 4.25 12 4.25"
              fill="#17aa5c"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7"
              fill="#17aa5c"
            />
          </svg>
        </div>
      );

    case "delete-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 18"
            fill={iconFillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m13.813 4.396-.285 4.608M3.188 4.396l.428 7.1c.11 1.82.164 2.729.619 3.383.225.323.514.596.85.8.476.291 1.064.378 1.998.404"
              stroke={iconStrokeColor}
              strokeLinecap="round"
            />
            <path
              d="m14.167 11.125-4.959 4.958m4.959 0-4.959-4.958"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2.125 4.396h12.75m-3.502 0-.484-.998c-.321-.662-.482-.994-.759-1.2a1.4 1.4 0 0 0-.194-.122c-.307-.16-.675-.16-1.412-.16-.754 0-1.132 0-1.444.167q-.104.055-.197.126c-.28.215-.437.559-.75 1.246l-.429.94"
              stroke={iconStrokeColor}
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "delete-cross-icon-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m12.188 3.438-.252 4.066M2.813 3.438l.377 6.265c.097 1.605.146 2.407.547 2.984.198.285.454.526.75.707.42.256.939.333 1.763.356"
              stroke="#e83f5b"
              strokeLinecap="round"
            />
            <path
              d="M12.5 9.375 8.125 13.75m4.375 0L8.125 9.375"
              stroke="#e83f5b"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M1.875 3.438h11.25m-3.09 0-.427-.88c-.283-.585-.425-.878-.67-1.06a1.3 1.3 0 0 0-.171-.108c-.27-.14-.596-.14-1.245-.14-.667 0-1 0-1.275.146q-.09.05-.174.112c-.247.19-.385.493-.661 1.099l-.379.83"
              stroke="#e83f5b"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "delete-cross-icon-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.01.962a2.25 2.25 0 0 1 1.165.422c.253.19.428.42.579.67.139.232.279.521.438.849l.32.66h3.238a.75.75 0 0 1 0 1.5H2.25a.75.75 0 1 1 0-1.5h3.307l.267-.585c.155-.34.292-.64.429-.88.147-.259.322-.499.578-.695.347-.266.753-.4 1.186-.44.327-.03.656-.026.983-.025.383 0 .727-.001 1.01.024M7.207 3.563h3.639a10 10 0 0 0-.378-.737.69.69 0 0 0-.59-.37 11 11 0 0 0-.851-.018c-.413 0-.673 0-.873.019a.69.69 0 0 0-.598.384 10 10 0 0 0-.35.722m9.074 6.969a.75.75 0 0 1 0 1.06l-2.095 2.095 2.095 2.095a.75.75 0 1 1-1.06 1.06l-2.095-2.094-2.095 2.095a.75.75 0 1 1-1.06-1.061l2.094-2.094-2.094-2.095a.75.75 0 0 1 1.06-1.06l2.095 2.094 2.095-2.095a.75.75 0 0 1 1.06 0"
              fill="#e83f5b"
            />
            <path
              opacity=".4"
              d="M6.683 17.005c-.613-.059-1.129-.182-1.59-.464a3.6 3.6 0 0 1-1.07-1.006c-.308-.444-.462-.951-.558-1.56-.093-.595-.138-1.338-.195-2.276l-.443-7.342c-.022-.372-.034-.559.078-.677s.3-.118.675-.118h10.84c.376 0 .564 0 .675.119.112.118.1.304.077.678l-.288 4.665c-.01.176-.016.264-.049.33-.032.067-.124.149-.307.313l-.074.07-.773.769c-.252.25-.377.375-.533.375s-.282-.125-.534-.375l-.773-.769a1.89 1.89 0 0 0-2.666 0 1.87 1.87 0 0 0 0 2.652l.773.768c.252.25.377.375.377.53s-.125.28-.377.53l-.773.77a1.87 1.87 0 0 0-.526 1.637c.038.222.057.332.011.386-.045.053-.144.052-.34.052a19 19 0 0 1-1.637-.057"
              fill="#e83f5b"
            />
          </svg>
        </div>
      );

    case "delete-filled":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M13.347 1.283c.565.05 1.097.223 1.553.563.337.251.571.56.771.893.186.309.373.694.585 1.131l.426.88H21a1 1 0 1 1 0 2H3a1 1 0 1 1 0-2h4.41l.356-.78c.206-.453.388-.852.57-1.172.198-.346.431-.666.773-.928.461-.354 1.003-.533 1.58-.586.436-.04.874-.034 1.311-.033.51 0 .97-.002 1.347.032M9.607 4.75h4.853a14 14 0 0 0-.503-.983c-.193-.32-.423-.46-.788-.493-.26-.023-.597-.024-1.135-.024-.55 0-.897 0-1.163.025-.374.034-.607.18-.797.513-.125.218-.26.51-.466.962m12.099 9.293a1 1 0 0 1 0 1.414l-2.793 2.793 2.793 2.793a1 1 0 0 1-1.414 1.414L17.5 19.664l-2.793 2.793a1 1 0 1 1-1.414-1.415l2.793-2.792-2.793-2.792a1 1 0 0 1 1.414-1.415l2.793 2.793 2.793-2.793a1 1 0 0 1 1.414 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M8.911 22.673c-.818-.078-1.506-.242-2.121-.618a4.75 4.75 0 0 1-1.425-1.342c-.412-.592-.617-1.268-.745-2.08-.124-.793-.184-1.784-.26-3.034l-.59-9.79c-.03-.496-.045-.745.103-.902.15-.157.4-.157.9-.157h14.453c.501 0 .752 0 .901.157.149.158.134.407.103.904l-.385 6.22c-.014.236-.021.353-.064.441s-.166.199-.41.418q-.051.045-.099.092l-1.03 1.026c-.336.333-.504.5-.712.5s-.376-.167-.71-.5l-1.031-1.025a2.523 2.523 0 0 0-3.555 0 2.49 2.49 0 0 0 0 3.535l1.03 1.025c.335.333.503.5.503.707s-.168.374-.503.707l-1.03 1.025a2.49 2.49 0 0 0-.701 2.184c.05.295.074.443.014.514-.06.07-.192.07-.454.069-.858-.003-1.576-.017-2.182-.076"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "delete-stroke":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 19 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.51 1.462a2.25 2.25 0 0 1 1.165.422c.253.19.428.42.579.67.139.232.279.521.438.849l.32.66h3.238a.75.75 0 0 1 0 1.5H2.75a.75.75 0 1 1 0-1.5h3.307l.267-.585c.155-.34.292-.64.429-.88.147-.259.322-.499.578-.695.347-.266.753-.4 1.186-.44.327-.03.656-.026.983-.025.383 0 .727-.001 1.01.024M7.707 4.063h3.639a10 10 0 0 0-.378-.737.69.69 0 0 0-.59-.37 11 11 0 0 0-.851-.018c-.413 0-.673 0-.873.019a.69.69 0 0 0-.598.384 10 10 0 0 0-.35.722m9.074 6.969a.75.75 0 0 1 0 1.06l-2.095 2.095 2.095 2.095a.75.75 0 1 1-1.06 1.06l-2.095-2.094-2.095 2.095a.75.75 0 1 1-1.06-1.061l2.094-2.094-2.094-2.095a.75.75 0 0 1 1.06-1.06l2.095 2.094 2.095-2.095a.75.75 0 0 1 1.06 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M7.183 17.505c-.613-.059-1.129-.182-1.59-.464a3.6 3.6 0 0 1-1.07-1.006c-.308-.444-.462-.951-.558-1.56-.093-.595-.138-1.338-.195-2.276l-.443-7.342c-.022-.372-.034-.559.078-.677s.3-.117.675-.117h10.84c.376 0 .564 0 .675.118s.1.304.077.678l-.288 4.665c-.01.176-.016.264-.049.33-.032.067-.124.149-.307.313l-.074.07-.773.769c-.252.25-.377.375-.533.375s-.282-.125-.534-.375l-.773-.77a1.893 1.893 0 0 0-2.666.001 1.87 1.87 0 0 0 0 2.652l.773.768c.252.25.377.375.377.53s-.125.28-.377.53l-.773.77a1.87 1.87 0 0 0-.526 1.637c.038.222.057.332.011.386-.045.053-.144.052-.34.052a19 19 0 0 1-1.637-.057"
              fill={iconFillColor}
              fillOpacity=".2"
            />
          </svg>
        </div>
      );

    case "date-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.167 10.833h4.167m-6.667 0h.007m4.16 3.334H6.667m6.667 0h-.008M15 1.667v1.666M5 1.667v1.666m-2.917 6.87c0-3.631 0-5.447 1.043-6.575C4.17 2.5 5.85 2.5 9.208 2.5h1.583c3.36 0 5.038 0 6.082 1.128s1.043 2.944 1.043 6.575v.428c0 3.63 0 5.446-1.043 6.574-1.044 1.128-2.723 1.128-6.082 1.128H9.208c-3.359 0-5.038 0-6.082-1.128s-1.043-2.943-1.043-6.574zM2.5 6.667h15"
              stroke={iconStrokeColor}
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "bulb-on":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.198 10.67H5.801c-.074 0-.15 0-.214.003a.9.9 0 0 0-.272.057.857.857 0 0 0-.497 1.025c.016.063.04.137.063.21.082.257.166.524.273.7.162.266.392.481.666.62l.059.296c.06.307.115.584.247.816.202.357.533.632.934.765.264.086.63.086.938.085.31.001.675.002.939-.085.401-.133.732-.408.934-.765.132-.232.186-.51.247-.816l.059-.295a1.66 1.66 0 0 0 .668-.622c.106-.175.191-.442.272-.698.024-.074.047-.148.064-.211a.857.857 0 0 0-.497-1.025.9.9 0 0 0-.272-.057c-.065-.004-.14-.004-.214-.004M8.88 13.458H7.117c.056.27.075.33.098.37a.45.45 0 0 0 .249.208c.04.013.104.02.534.02s.495-.007.535-.02a.45.45 0 0 0 .249-.208c.023-.04.042-.1.098-.37"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8 4.417c-2.006 0-3.667 1.683-3.667 3.804 0 .57.12 1.108.336 1.591a.667.667 0 0 1-1.219.542A5.2 5.2 0 0 1 3 8.221c0-2.818 2.22-5.138 5-5.138s5 2.32 5 5.138c0 .76-.16 1.482-.45 2.133a.667.667 0 1 1-1.219-.542 3.9 3.9 0 0 0 .336-1.591c0-2.121-1.661-3.804-3.667-3.804"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8 .75c.368 0 .666.298.666.667v.666a.667.667 0 1 1-1.333 0v-.666c0-.369.299-.667.667-.667m5.185 2.148c.26.26.26.682 0 .943l-.472.471a.667.667 0 1 1-.942-.943l.471-.471c.26-.26.682-.26.943 0m-10.37 0c.26-.26.682-.26.943 0l.471.472a.667.667 0 0 1-.943.942l-.471-.471a.667.667 0 0 1 0-.943M.667 8.083c0-.368.298-.666.666-.666H2A.667.667 0 1 1 2 8.75h-.667a.667.667 0 0 1-.666-.667m12.666 0c0-.368.299-.666.667-.666h.666a.667.667 0 1 1 0 1.333H14a.667.667 0 0 1-.667-.667"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "image":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill={iconFillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M1.667 8c0-2.986 0-4.478.927-5.406.928-.927 2.42-.927 5.406-.927s4.478 0 5.406.927c.927.928.927 2.42.927 5.406s0 4.478-.927 5.406c-.928.927-2.42.927-5.406.927s-4.478 0-5.406-.927c-.927-.928-.927-2.42-.927-5.406Z"
              stroke={iconStrokeColor}
            />
            <path
              d="M3.334 14c2.914-3.483 6.182-8.077 10.998-4.972"
              stroke={iconStrokeColor}
            />
          </svg>
        </div>
      );
    case "image-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.075 2h-.15c-2.175 0-3.91 0-5.27.183-1.405.189-2.558.589-3.47 1.501-.913.913-1.313 2.066-1.502 3.47C1.5 8.515 1.5 10.25 1.5 12.427v.149c0 2.175 0 3.91.183 5.27.189 1.405.589 2.559 1.501 3.47.913.913 2.066 1.313 3.47 1.502C8.015 23 9.75 23 11.927 23h.148c2.176 0 3.911 0 5.271-.183 1.405-.189 2.559-.589 3.47-1.501.913-.912 1.313-2.066 1.502-3.47.183-1.36.183-3.096.183-5.272v-.148c0-2.176 0-3.911-.183-5.271-.189-1.405-.589-2.558-1.501-3.47s-2.066-1.313-3.47-1.502C15.985 2 14.25 2 12.074 2"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.5 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-.58 14.835a9 9 0 0 1-.35-.054c1.905-2.303 3.846-4.631 6.027-6.093 1.26-.845 2.556-1.367 3.925-1.431 1.2-.057 2.515.236 3.972 1.056-.01 1.35-.045 2.406-.16 3.266-.16 1.182-.455 1.844-.934 2.323-.478.479-1.14.774-2.322.933-1.212.163-2.812.165-5.08.165-2.267 0-3.867-.002-5.078-.165"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "code-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill={iconFillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.667 8c0-2.986 0-4.478.927-5.406.928-.927 2.42-.927 5.406-.927s4.478 0 5.406.927c.927.928.927 2.42.927 5.406s0 4.478-.927 5.406c-.928.927-2.42.927-5.406.927s-4.478 0-5.406-.927c-.927-.928-.927-2.42-.927-5.406Z"
              stroke={iconStrokeColor}
            />
            <path
              d="M10.667 10.667c.41 0 .743-.341.743-.762v-.828c0-.202.079-.395.218-.538l.263-.27a.387.387 0 0 0 0-.538l-.263-.27a.77.77 0 0 1-.218-.538v-.828a.753.753 0 0 0-.744-.762m-5.333 5.334a.753.753 0 0 1-.743-.762v-.828a.77.77 0 0 0-.218-.538l-.263-.27a.39.39 0 0 1 0-.538l.263-.27a.77.77 0 0 0 .218-.538v-.828c0-.42.333-.762.743-.762M6.667 8h.006m2.654 0h.006"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "source-code":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill={iconFillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m11.334 5.333 1.226 1.234c.516.518.774.778.774 1.1s-.258.581-.774 1.1L11.334 10M4.667 5.333 3.44 6.567c-.516.518-.773.778-.773 1.1s.257.581.773 1.1L4.667 10m5-7.333L6.334 13.333"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "mail-outlined":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill={iconFillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m1.334 4 4.608 2.611c1.7.963 2.417.963 4.116 0L14.667 4"
              stroke={iconStrokeColor}
              strokeLinejoin="round"
            />
            <path
              d="M1.344 8.984c.044 2.043.065 3.065.82 3.822s1.803.784 3.902.836c1.294.033 2.575.033 3.868 0 2.1-.053 3.149-.079 3.903-.836s.776-1.778.82-3.822c.013-.657.013-1.31 0-1.968-.044-2.043-.066-3.065-.82-3.822s-1.804-.784-3.903-.836a77 77 0 0 0-3.868 0c-2.099.052-3.148.079-3.903.836s-.775 1.779-.819 3.822c-.014.657-.014 1.31 0 1.968Z"
              stroke={iconStrokeColor}
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "money-bag":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill={iconFillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.962 11.224a10.5 10.5 0 0 0-2.984-5.745c-.345-.335-.517-.502-.897-.657-.381-.155-.708-.155-1.362-.155H7.28c-.654 0-.98 0-1.362.155-.38.155-.552.322-.897.657a10.5 10.5 0 0 0-2.984 5.745c-.325 1.958 1.482 3.443 3.5 3.443h4.923c2.02 0 3.826-1.485 3.5-3.443"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4.838 2.962c-.138-.2-.337-.472.074-.534.424-.064.863.226 1.294.22.389-.005.587-.178.8-.424.224-.26.57-.89.994-.89.423 0 .77.63.994.89.213.246.41.419.8.424.43.006.87-.284 1.293-.22.412.062.213.334.075.534l-.622.905c-.266.387-.399.58-.677.69-.279.11-.638.11-1.358.11h-1.01c-.72 0-1.08 0-1.358-.11s-.411-.303-.678-.69z"
              stroke={iconStrokeColor}
              strokeLinejoin="round"
            />
            <path
              d="M9.085 8.612C8.94 8.08 8.207 7.6 7.326 7.96s-1.02 1.515.312 1.638c.602.055.994-.064 1.354.275a.924.924 0 0 1-.493 1.536c-.919.254-1.828-.143-1.927-.707m1.323-3.373v.507m0 3.651v.51"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "arrow-expand":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 19 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14 1.266c.844-.012 1.5 0 4.234 0 0 1.734.012 3.39 0 4.234m-.228-4.009-7.004 7.005M.766 14.5c-.012.845 0 2.5 0 4.234 1.734 0 3.39.012 4.234 0m3.002-7.236L.998 18.503"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "arrow-strink":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 21 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20.03 1.53A.75.75 0 0 0 18.97.47zM12 8.5h-.75c0 .414.336.75.75.75zm.75-5a.75.75 0 0 0-1.5 0zM17 9.25a.75.75 0 0 0 0-1.5zM18.97.47l-7.5 7.5 1.06 1.06 7.5-7.5zM12.75 8.5v-5h-1.5v5zm-.75.75h5v-1.5h-5z"
              fill="#141B34"
            />
            <path
              d="M9 11.5 1.5 19M9 11.5v5m0-5H4"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "menu-burger":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.333 4.167h13.334"
              stroke={iconStrokeColor}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 10H5m1.667 5.833h6.666"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "green-bulb":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 33 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="m19.887 27.356.153-.796h-7.072l.153.796c.166.87.25 1.304.436 1.648a2.38 2.38 0 0 0 1.313 1.123c.36.124.784.124 1.634.124s1.275 0 1.634-.124a2.38 2.38 0 0 0 1.313-1.123c.186-.344.27-.779.436-1.649M16.503 7.563c-4.937 0-8.938 4.128-8.938 9.22C7.565 19 8.94 22 11.002 24.811l1.226-1.224h8.857l.918 1.224c2.062-2.811 3.437-5.764 3.437-8.028 0-5.092-4.001-9.22-8.937-9.22"
              fill="#17AA5C"
            />
            <path
              d="M19.964 26.545c1.39-.45 1.947-1.721 2.103-3 .047-.382-.267-.7-.652-.7l-9.756.001a.664.664 0 0 0-.67.734c.153 1.276.54 2.209 2.013 2.965m6.962 0h-6.962m6.962 0c-.167 2.674-.94 3.733-3.451 3.704-2.687.05-3.306-1.26-3.511-3.704"
              stroke="#17AA5C"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8.375 20.625a9.4 9.4 0 0 1-.81-3.842c0-5.092 4.001-9.22 8.938-9.22 4.936 0 8.937 4.128 8.937 9.22a9.4 9.4 0 0 1-.81 3.842"
              stroke="#17AA5C"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M16.503 2.75v1.375M30.253 16.5h-1.375m-24.751 0H2.752m23.472-9.722-.972.973M7.753 7.75l-.972-.972"
              stroke="#17AA5C"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "undo-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 8.5v2.612a.65.65 0 0 1-1.066.5L2.599 7.999a.65.65 0 0 1 0-.998l4.335-3.613a.65.65 0 0 1 1.066.5V6.5h4a8 8 0 0 1 0 16H9a1 1 0 1 1 0-2h3a6 6 0 1 0 0-12z"
              fill="#455245"
            />
          </svg>
        </div>
      );
    case "redo-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16 8.5h-4a6 6 0 1 0 0 12h3a1 1 0 1 1 0 2h-3a8 8 0 0 1 0-16h4V3.888a.65.65 0 0 1 1.066-.5l4.335 3.613a.65.65 0 0 1 0 .998l-4.335 3.613a.65.65 0 0 1-1.066-.5z"
              fill="#455245"
            />
          </svg>
        </div>
      );
    case "ai-command":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 127 55"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g filter="url(#a)">
              <path
                d="M10 23.5C10 13.835 17.835 6 27.5 6h73.486c9.665 0 17.5 7.835 17.5 17.5s-7.835 17.5-17.5 17.5H27.5C17.835 41 10 33.165 10 23.5"
                fill="url(#b)"
                shapeRendering="crispEdges"
              />
              <path
                d="M10.5 23.5c0-9.389 7.611-17 17-17h73.486c9.389 0 17 7.611 17 17s-7.611 17-17 17H27.5c-9.389 0-17-7.611-17-17Z"
                stroke="#865EC3"
                shapeRendering="crispEdges"
              />
              <g clipPath="url(#c)" fill="#F9FBF9">
                <path d="M28.463 24.773c0 .096-.042.17-.129.21q-.25.115-.503.225l-.42.184-.49.213-.485.212c-.164.071-.328.146-.494.215-.48.197-.87.503-1.168.929a3.5 3.5 0 0 0-.33.638c-.102.24-.21.476-.314.714l-.31.716-.28.639c-.03.068-.055.14-.09.205a.23.23 0 0 1-.227.126c-.108-.007-.177-.071-.22-.171l-.288-.672-.245-.577-.281-.645-.234-.54a2.5 2.5 0 0 0-.573-.805 2.6 2.6 0 0 0-.759-.498c-.285-.124-.567-.255-.851-.38l-.93-.407q-.339-.148-.678-.3c-.191-.084-.21-.292-.082-.404.06-.052.142-.078.217-.112q.288-.127.58-.253l.565-.245.485-.212c.165-.072.329-.147.495-.214.483-.194.902-.474 1.216-.896.142-.19.253-.398.345-.618.08-.19.166-.376.248-.564l.244-.566.246-.56.213-.49.091-.198c.047-.095.128-.128.23-.122.1.006.165.062.204.15l.355.809.309.716q.154.358.315.713c.075.166.148.333.236.491.153.278.363.51.611.707.193.152.403.272.63.368.214.09.425.188.638.281l.646.278.71.313q.204.09.41.177c.085.035.142.12.142.22m-2.862-.4c0-.102-.052-.171-.141-.215-.074-.036-.149-.068-.22-.108a3.2 3.2 0 0 1-.822-.635 3.2 3.2 0 0 1-.563-.86.233.233 0 0 0-.333-.114c-.114.069-.149.195-.082.324.08.154.16.31.25.459.214.35.49.646.813.9.23.18.481.326.745.45.168.08.352-.025.353-.201m5.885-4.368c0 .101-.064.136-.13.165l-.935.406c-.193.085-.39.164-.575.264a1.34 1.34 0 0 0-.598.632c-.149.324-.288.652-.432.978l-.221.498c-.025.055-.067.09-.132.09s-.105-.04-.129-.094l-.307-.717c-.108-.252-.21-.508-.332-.754a1.36 1.36 0 0 0-.635-.64c-.265-.127-.537-.242-.805-.362l-.718-.32c-.057-.025-.093-.067-.094-.128-.001-.065.037-.11.095-.135.211-.093.424-.182.636-.275.212-.092.42-.19.633-.28a2 2 0 0 0 .445-.24 1.46 1.46 0 0 0 .453-.567q.21-.473.418-.948l.207-.48c.026-.06.07-.098.134-.098q.094.002.134.095l.327.75c.118.263.227.532.359.789.146.285.38.49.671.623q.36.164.724.32l.71.308c.057.025.096.066.097.12m-2.937-.95a.21.21 0 0 0-.206.121.23.23 0 0 0 .01.23q.168.267.404.479c.129.114.26.227.418.302.108.05.219.015.287-.086a.23.23 0 0 0-.033-.285q-.051-.044-.11-.08a2.1 2.1 0 0 1-.566-.563c-.049-.073-.111-.126-.204-.118" />
              </g>
              <path
                d="M41.086 20.622h-.07c-.266 1.008-.602 2.24-.896 3.304L38.93 28h-1.302l-2.38-8.4h1.106l1.106 4.13c.28 1.12.56 2.212.798 3.332h.098c.294-1.162.574-2.184.91-3.318l1.246-4.144h1.148l1.246 4.144c.322 1.134.588 2.156.882 3.318h.098c.238-1.12.532-2.212.812-3.332l1.078-4.13h1.078l-2.38 8.4h-1.302l-1.204-4.074c-.294-1.064-.644-2.296-.882-3.304m7.84.868v1.89h.027c.238-1.33.896-1.89 1.974-1.89h.448v1.05h-.532c-1.302 0-1.918.532-1.918 1.89V28h-.966v-6.51zm4.818 0V28h-.966v-6.51zm.098-2.072v.952h-1.176v-.952zm1.45 2.926v-.854h1.05v-1.862h.967v1.862h2.198v.854h-2.198v3.668c0 .798.308 1.218 1.092 1.218.378 0 .658-.056 1.036-.168l.14.882c-.448.126-.798.21-1.344.21-1.302 0-1.89-.84-1.89-2.058v-3.752zm8.48 5.81c-2.017 0-3.305-1.274-3.305-3.388 0-2.142 1.358-3.43 3.276-3.43 1.904 0 2.982 1.218 2.982 3.024 0 .168-.014.42-.028.686h-5.264c.112 1.414.938 2.24 2.338 2.24 1.288 0 1.806-.672 2.044-1.512l.868.252c-.336 1.33-1.302 2.128-2.912 2.128m-2.31-3.906h4.353c-.07-1.302-.756-2.058-2.1-2.058-1.274 0-2.1.7-2.254 2.058m13.312-2.758h1.022l.812 2.52c.35 1.022.658 2.114.98 3.192h.028c.294-1.12.616-2.114.966-3.234l.742-2.478h.98L78.134 28h-1.12l-.938-2.884c-.294-.938-.546-1.834-.812-2.772h-.028a58 58 0 0 1-.798 2.772L73.528 28h-1.12l-2.198-6.51h.994l.812 2.478c.378 1.106.7 2.156.98 3.234h.042c.322-1.078.616-2.17.952-3.192zm7.75 0V28h-.967v-6.51zm.097-2.072v.952h-1.176v-.952zm1.451 2.926v-.854h1.05v-1.862h.966v1.862h2.198v.854h-2.198v3.668c0 .798.308 1.218 1.092 1.218.378 0 .658-.056 1.036-.168l.14.882c-.448.126-.798.21-1.344.21-1.302 0-1.89-.84-1.89-2.058v-3.752zm6.684-2.926v3.822h.014c.28-1.274 1.148-1.904 2.324-1.904 1.778 0 2.366 1.19 2.366 2.576V28h-.966v-3.878c0-.952-.406-1.904-1.736-1.904-1.246 0-2.002.686-2.002 1.904V28h-.966v-8.582zm14.526 5.992h-3.864L100.382 28h-1.078l3.514-8.4h1.092l3.514 8.4h-1.092zm-1.89-4.816h-.07c-.336.91-.784 2.072-1.176 3.038l-.378.924h3.164l-.364-.924a88 88 0 0 1-1.176-3.038m6.158-.994V28h-1.008v-8.4z"
                fill="#F9FBF9"
              />
            </g>
            <defs>
              <linearGradient
                id="b"
                x1="-4.407"
                y1="70.531"
                x2="122.784"
                y2="49.539"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#865EC3" />
                <stop offset=".484" stopColor="#865EC3" stopOpacity=".7" />
                <stop offset="1" stopColor="#865EC3" />
              </linearGradient>
              <clipPath id="c">
                <path fill="#fff" d="M18 17h13.486v13H18z" />
              </clipPath>
              <filter
                id="a"
                x="0"
                y="0"
                width="128.486"
                height="55"
                filterUnits="userSpaceOnUse"
                colorInterpolationFilters="sRGB"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                  in="SourceAlpha"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                  result="hardAlpha"
                />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="5" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix values="0 0 0 0 0.52549 0 0 0 0 0.368627 0 0 0 0 0.764706 0 0 0 0.3 0" />
                <feBlend
                  in2="BackgroundImageFix"
                  result="effect1_dropShadow_14190_11223"
                />
                <feBlend
                  in="SourceGraphic"
                  in2="effect1_dropShadow_14190_11223"
                  result="shape"
                />
              </filter>
            </defs>
          </svg>
        </div>
      );
    case "magic-stick":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <mask
              id="a"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="24"
              height="25"
            >
              <path d="M24 .5H0v24h24z" fill="#fff" />
            </mask>
            <g mask="url(#a)" fill="#455245" stroke="#455245">
              <path d="m16.795 10.381.347-.347-.354-.353a.5.5 0 0 1 .007.7Zm0 0-.007.007-9.899 9.9a.5.5 0 0 1-.707 0L4.06 18.165a.5.5 0 0 1 0-.707l6.717-6.717.354.353 2.121 2.121.354.354.353-.354 2.828-2.828zm-.007-.7-2.12-2.122.353-.353zm1.732-3.094-.232-.528-.074-.17-.169-.08-.56-.267.56-.267.169-.08.075-.17.23-.529.232.528.075.171.168.08.561.267-.56.266-.169.08-.075.171zm0 9.167-.232-.528-.074-.17-.169-.08-.56-.267.56-.267.169-.08.075-.17.23-.529.232.528.075.171.168.08.561.267-.56.266-.169.08-.075.171zm-8.8-9.167-.231-.528-.075-.17-.169-.08-.56-.267.56-.267.169-.08.075-.17.231-.529.231.528.075.171.169.08.56.267-.56.266-.169.08-.075.171z" />
            </g>
          </svg>
        </div>
      );
    case "bold-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 11.5h4.5a2.5 2.5 0 0 0 0-5H8zM18 16a4.5 4.5 0 0 1-4.5 4.5H6.65a.65.65 0 0 1-.65-.65V5.15a.65.65 0 0 1 .65-.65h5.85a4.5 4.5 0 0 1 3.256 7.606A4.5 4.5 0 0 1 18 16M8 13.5v5h5.5a2.5 2.5 0 0 0 0-5z"
              fill="#455245"
            />
          </svg>
        </div>
      );
    case "italic-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9 5.5a1 1 0 0 1 1-1h9a1 1 0 1 1 0 2h-3.765l-4.375 12H14a1 1 0 1 1 0 2H5a1 1 0 1 1 0-2h3.765l4.375-12H10a1 1 0 0 1-1-1"
              fill="#455245"
            />
          </svg>
        </div>
      );
    case "underline-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 4.5a1 1 0 0 0-2 0v7c0 3.866 1 7 6 7s6-3.134 6-7v-7a1 1 0 1 0-2 0v7c0 2.761 0 5-4 5s-4-2.239-4-5zm-2 15a1 1 0 1 0 0 2h12a1 1 0 1 0 0-2z"
              fill="#455245"
            />
          </svg>
        </div>
      );
    case "strikethrough-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17.154 14.5q.346.774.346 1.72 0 2.014-1.571 3.147-1.573 1.133-4.343 1.133-2.179 0-4.32-.898a.91.91 0 0 1-.55-.85c0-.734.803-1.201 1.488-.938a8.8 8.8 0 0 0 3.178.602q3.826 0 3.839-2.197a2.2 2.2 0 0 0-.648-1.603l-.12-.117H4a1 1 0 1 1 0-2h16a1 1 0 1 1 0 2zm-4.134-3.02c.01.004.008.02-.004.02H7.633l-.007-.003a4 4 0 0 1-.478-.519Q6.5 10.142 6.5 8.952q0-1.854 1.397-3.153Q9.296 4.5 12.222 4.5q1.923 0 3.701.747a.87.87 0 0 1 .521.809c0 .704-.772 1.157-1.44.938a8 8 0 0 0-2.506-.388q-3.72 0-3.719 2.346 0 .63.654 1.099c.436.313 1.613.75 1.613.75z"
              fill="#455245"
            />
          </svg>
        </div>
      );
    case "textA-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 20.5a1 1 0 0 1 1-1h16a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1m12.496-6H8.504l-1.349 3.371A1 1 0 1 1 5.3 17.13l5.45-13a1 1 0 0 1 .928-.629h.646a1 1 0 0 1 .928.629l5.45 13a1 1 0 0 1-1.856.742zm-.8-2L12 6.385 9.304 12.5z"
              fill="#455245"
            />
          </svg>
        </div>
      );
    case "link-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.015 18.534a1 1 0 1 1 0-2h1a4 4 0 1 0 0-8h-1a1 1 0 1 1 0-2h1a6 6 0 0 1 0 12zm-5.001-1a1 1 0 0 1-1 1h-1a6 6 0 0 1-6.049-6 6 6 0 0 1 6.05-6h.999a1 1 0 0 1 0 2h-1a4 4 0 0 0 0 8h1a1 1 0 0 1 1 1m6-6a1 1 0 1 1 0 2.001h-8a1 1 0 0 1 0-2.001z"
              fill="#455245"
            />
          </svg>
        </div>
      );
    case "image-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M5.321 6.5c-.381 0-.821.36-.821.969v5.834l2.638-3.53q.043-.058.094-.109a2.5 2.5 0 0 1 3.595.065l3.571 4.263 1.084-1.078.001-.001a2.5 2.5 0 0 1 3.535.001q.036.037.068.076l.414.508v-6.03c0-.609-.44-.968-.821-.968zm16.179.969c0-1.565-1.191-2.969-2.821-2.969H5.32C3.691 4.5 2.5 5.904 2.5 7.469V18.5a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2zm-2 9.197-1.924-2.363a.5.5 0 0 0-.68.025l-.002.002-1.858 1.848a1 1 0 0 1-1.471-.066L9.33 11.056a.5.5 0 0 0-.644-.013l-4.186 5.6v.888c0 .61.44.969.821.969H18.68c.381 0 .821-.36.821-.969z"
              fill="#455245"
            />
            <path
              d="M15 11a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"
              fill="#455245"
            />
          </svg>
        </div>
      );
    case "filter-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.875 4.875H3.75m-1.875 6.25h3.75m5.625 0h1.875m-3.75-6.25h3.75"
              stroke="#191F19"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3.75 4.875c0-.582 0-.874.095-1.103.127-.307.37-.55.677-.677C4.752 3 5.042 3 5.625 3c.582 0 .874 0 1.103.095.307.127.55.37.677.677.095.23.095.52.095 1.103 0 .582 0 .874-.095 1.103a1.25 1.25 0 0 1-.677.677c-.23.095-.52.095-1.103.095-.582 0-.874 0-1.103-.095a1.25 1.25 0 0 1-.677-.677c-.095-.23-.095-.52-.095-1.103Zm3.75 6.25c0-.582 0-.874.095-1.103.127-.307.37-.55.677-.677.23-.095.52-.095 1.103-.095.582 0 .874 0 1.103.095.307.127.55.37.677.677.095.23.095.52.095 1.103 0 .582 0 .874-.095 1.103a1.25 1.25 0 0 1-.677.677c-.23.095-.52.095-1.103.095-.582 0-.874 0-1.103-.095a1.25 1.25 0 0 1-.677-.677c-.095-.23-.095-.52-.095-1.103Z"
              stroke="#191F19"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      );
    case "column-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.5 4.844a.625.625 0 0 0 0-1.25H5v-.76c0-.085 0-.21-.016-.315a.74.74 0 0 0-.407-.573.76.76 0 0 0-.706.039c-.094.053-.192.13-.259.182l-.016.013c-.28.219-.672.537-.997.852a4 4 0 0 0-.447.492 1.7 1.7 0 0 0-.175.281 1 1 0 0 0-.102.414c0 .172.055.317.102.413.05.103.113.199.175.282a4 4 0 0 0 .447.492c.325.314.716.632.997.852l.016.013c.067.052.165.129.259.182a.76.76 0 0 0 .706.038.74.74 0 0 0 .407-.572C5 5.813 5 5.689 5 5.603v-.76zm-10 6.562a.625.625 0 0 1 0-1.25H10v-.759c0-.086 0-.21.016-.316a.74.74 0 0 1 .407-.572c.32-.153.6-.02.706.038.094.053.192.13.259.182l.016.013c.28.22.672.538.997.852.162.156.322.326.447.492.062.083.125.179.175.282a1 1 0 0 1 .102.413 1 1 0 0 1-.102.414c-.05.103-.113.198-.175.281a4 4 0 0 1-.447.492 13 13 0 0 1-.997.852l-.016.013c-.067.052-.165.13-.259.182a.76.76 0 0 1-.706.039.74.74 0 0 1-.407-.573 2 2 0 0 1-.016-.315v-.76z"
              fill="#191f19"
            />
          </svg>
        </div>
      );
    case "sort-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.5 3.625h10M11.25 8h-7.5M5 12.375h5"
              stroke="#191F19"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "add-plus":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 41 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 8.5a8 8 0 0 1 8-8h25a8 8 0 0 1 8 8v25a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z"
              fill="#17AA5C"
              fillOpacity=".1"
            />
            <path
              opacity=".3"
              d="M20.557 10.75c2.19 0 3.912 0 5.255.18 1.377.186 2.469.573 3.327 1.43.858.86 1.245 1.951 1.43 3.328.181 1.343.181 3.064.181 5.255v.114c0 2.19 0 3.912-.18 5.255-.186 1.377-.573 2.469-1.43 3.327-.86.858-1.951 1.245-3.328 1.43-1.343.181-3.064.181-5.255.181h-.114c-2.19 0-3.912 0-5.255-.18-1.377-.186-2.469-.573-3.327-1.43-.858-.86-1.245-1.951-1.43-3.328-.181-1.343-.181-3.064-.181-5.255v-.114c0-2.19 0-3.912.18-5.255.186-1.377.573-2.469 1.43-3.327.86-.858 1.951-1.245 3.328-1.43 1.343-.181 3.064-.181 5.255-.181z"
              fill="#17AA5C"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M20.5 16a1 1 0 0 1 1 1v3h3a1 1 0 1 1 0 2h-3v3a1 1 0 1 1-2 0v-3h-3a1 1 0 1 1 0-2h3v-3a1 1 0 0 1 1-1"
              fill="#17AA5C"
            />
          </svg>
        </div>
      );
    case "plus-filled":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 25 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".3"
              d="M12.557 1.75c2.19 0 3.912 0 5.255.18 1.377.186 2.469.573 3.327 1.43.858.86 1.245 1.951 1.43 3.328.181 1.343.181 3.064.181 5.255v.114c0 2.19 0 3.912-.18 5.255-.186 1.377-.573 2.469-1.43 3.327-.86.858-1.951 1.245-3.328 1.43-1.343.181-3.064.181-5.255.181h-.114c-2.19 0-3.912 0-5.255-.18-1.377-.186-2.469-.573-3.327-1.43-.858-.86-1.245-1.951-1.43-3.328-.181-1.343-.181-3.064-.181-5.255v-.114c0-2.19 0-3.912.18-5.255.186-1.377.573-2.469 1.43-3.327.86-.858 1.951-1.245 3.328-1.43 1.343-.181 3.064-.181 5.255-.181z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.5 7a1 1 0 0 1 1 1v3h3a1 1 0 1 1 0 2h-3v3a1 1 0 1 1-2 0v-3h-3a1 1 0 1 1 0-2h3V8a1 1 0 0 1 1-1"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "cross-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m8.625 5.375-3.25 3.25m3.25 0-3.25-3.25"
              stroke={iconStrokeColor}
              strokeWidth=".813"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M1.854 7c0-2.426 0-3.639.754-4.392S4.575 1.854 7 1.854s3.639 0 4.393.754c.753.753.753 1.966.753 4.392s0 3.639-.753 4.392c-.754.754-1.967.754-4.393.754s-3.638 0-4.392-.754C1.854 10.64 1.854 9.426 1.854 7Z"
              stroke={iconStrokeColor}
              strokeWidth=".813"
            />
          </svg>
        </div>
      );
    case "download-outlined":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.5 2.031c.345 0 .625.28.625.625V6.72h.938a.625.625 0 0 1 .441 1.067L7.942 9.348a.625.625 0 0 1-.884 0L5.496 7.786a.625.625 0 0 1 .442-1.067h.937V2.656c0-.345.28-.625.625-.625M2.397 9.852a.625.625 0 0 1 .72.514l.138.83c.05.302.311.523.617.523h7.257a.625.625 0 0 0 .616-.522l.139-.831a.625.625 0 0 1 1.233.206l-.139.83a1.875 1.875 0 0 1-1.85 1.567H3.873a1.875 1.875 0 0 1-1.85-1.567l-.138-.83a.625.625 0 0 1 .513-.72"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "download-outlined-table":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="17"
            height="17"
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {" "}
            <path
              d="M8.5 10.27V3.189m0 7.083c-.496 0-1.422-1.413-1.77-1.771m1.77 1.77c.496 0 1.423-1.412 1.771-1.77m3.895 3.187c0 1.758-.367 2.124-2.125 2.124H4.958c-1.758 0-2.125-.366-2.125-2.124"
              stroke="#455245"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "send-mail":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.745 2.242a63 63 0 0 1 3.353 0h.047c.943.025 1.72.044 2.345.153q.347.059.656.166a.6.6 0 0 1 .156.06c.323.134.614.321.879.587.468.47.693 1.017.806 1.67.107.614.123 1.37.143 2.287v.047c.009.384.012.656.01.955a.62.62 0 0 1-.634.61.63.63 0 0 1-.615-.637c.002-.28-.001-.538-.01-.901-.01-.469-.018-.865-.034-1.206-.012-.254-.018-.38-.11-.431s-.205.013-.43.14L9.659 7.244c-.812.46-1.499.759-2.237.759s-1.425-.298-2.238-.759l-2.647-1.5c-.225-.128-.338-.192-.43-.141-.092.05-.098.177-.11.43-.016.342-.025.739-.035 1.207-.013.606-.013.92 0 1.526.02.975.036 1.637.125 2.146.083.48.223.765.46 1.004.236.236.525.378 1.02.464.525.091 1.208.11 2.21.135.363.01.698.016 1.021.02a.63.63 0 0 1 .624.627c0 .344-.28.624-.624.62-.333-.003-.678-.01-1.053-.02H5.7c-.944-.024-1.72-.044-2.345-.152-.664-.116-1.22-.341-1.691-.813-.469-.47-.693-1.017-.807-1.67-.107-.616-.123-1.373-.143-2.29V8.79a31 31 0 0 1 0-1.579v-.047c.02-.916.036-1.673.142-2.287.114-.653.338-1.2.807-1.67.47-.473 1.027-.698 1.69-.813.626-.109 1.402-.128 2.346-.152z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8.672 12.066a.625.625 0 0 1 0-1.25h2.812v-.371c0-.11 0-.245.014-.355v-.002c.01-.08.055-.44.409-.61.354-.173.666.016.734.057l.002.001c.096.058.203.142.29.21l.02.016c.235.184.537.423.782.66.122.12.247.255.347.4.088.127.215.346.215.616 0 .269-.127.488-.215.616-.1.144-.225.28-.347.399a10 10 0 0 1-.782.66l-.02.015a3 3 0 0 1-.29.21l-.002.002c-.068.04-.38.23-.735.058-.353-.172-.398-.532-.408-.61v-.003a3 3 0 0 1-.014-.355v-.364z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "send-circle":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10 20.382a10 10 0 1 0 0-20 10 10 0 0 0 0 20m4.634-10.884-3.75-3.75a1.25 1.25 0 0 0-1.768 0l-3.75 3.75a1.25 1.25 0 0 0 1.768 1.768L8.75 9.649v4.483a1.25 1.25 0 1 0 2.5 0V9.649l1.616 1.617a1.25 1.25 0 0 0 1.768-1.768"
              fill="#B7C4B7"
            />
          </svg>
        </div>
      );
    case "ai-close":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 10 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.854 9.528a.5.5 0 0 1-.707.708L5 6.089.854 10.236a.5.5 0 0 1-.707-.708l4.146-4.146L.147 1.236A.5.5 0 1 1 .854.528L5 4.675 9.147.528a.5.5 0 1 1 .707.708L5.707 5.382z"
              fill="#B7C4B7"
            />
          </svg>
        </div>
      );
    case "ai-star":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="13.5"
            height="13"
            viewBox="0 0 21 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#a)" fill="#fff">
              <path d="M16.098 12.34a.33.33 0 0 1-.2.325c-.255.119-.515.231-.773.345l-.646.283-.754.327-.746.326c-.253.11-.506.225-.761.33a4 4 0 0 0-1.796 1.43c-.213.306-.363.642-.508.982-.157.368-.323.732-.483 1.099l-.477 1.101q-.215.492-.432.983c-.046.105-.084.214-.139.315a.35.35 0 0 1-.347.195c-.167-.01-.274-.11-.338-.264q-.221-.517-.445-1.033l-.376-.888q-.216-.498-.433-.992l-.36-.832a3.8 3.8 0 0 0-.881-1.238 4 4 0 0 0-1.167-.766c-.439-.19-.873-.391-1.31-.585q-.715-.314-1.43-.625l-1.044-.46c-.294-.132-.324-.452-.126-.623.092-.08.22-.121.334-.172q.444-.198.892-.39l.87-.377.746-.327c.253-.11.505-.226.762-.329.743-.298 1.387-.729 1.87-1.377.218-.294.39-.614.53-.951.123-.292.256-.579.382-.869l.376-.87.378-.86.328-.755q.067-.153.14-.305c.072-.147.197-.197.354-.188.155.009.253.095.313.23l.546 1.245.476 1.102q.239.55.485 1.098c.115.254.228.511.363.755.236.427.558.784.94 1.087.296.235.62.419.968.566.33.14.655.29.983.433.33.144.663.283.994.428l1.09.481q.315.139.633.271c.13.055.218.185.219.34m-4.404-.615c-.001-.157-.08-.263-.218-.33-.113-.056-.228-.106-.339-.166a4.9 4.9 0 0 1-1.264-.978 4.9 4.9 0 0 1-.865-1.323.358.358 0 0 0-.512-.175c-.176.106-.23.3-.127.498.124.238.247.477.386.706.329.539.754.994 1.25 1.384.354.278.74.502 1.147.694.257.121.54-.038.542-.31m9.054-6.721c0 .155-.097.209-.2.254-.478.21-.96.415-1.439.625-.297.13-.599.252-.884.405-.41.22-.724.547-.92.973-.229.498-.443 1.002-.664 1.504q-.169.384-.341.767c-.038.085-.103.139-.202.138-.1 0-.162-.06-.199-.144-.159-.367-.313-.736-.472-1.103-.167-.388-.324-.782-.51-1.16a2.1 2.1 0 0 0-.978-.984c-.408-.196-.826-.373-1.24-.558q-.55-.247-1.103-.492c-.088-.039-.143-.104-.145-.198-.002-.1.057-.17.146-.208q.49-.21.979-.422c.325-.142.648-.291.974-.43.24-.103.476-.21.684-.371.303-.234.54-.52.697-.871q.325-.729.643-1.46l.32-.739c.039-.09.106-.149.205-.15.096 0 .165.053.206.146q.248.578.504 1.153c.18.407.348.82.55 1.215.226.44.585.754 1.035.96q.554.25 1.112.492l1.094.474c.086.038.147.101.149.184M16.23 3.543a.32.32 0 0 0-.317.187.35.35 0 0 0 .016.354q.26.412.621.736c.199.176.401.35.645.464.165.078.335.024.44-.131a.35.35 0 0 0-.05-.44c-.05-.047-.112-.083-.17-.123a3.2 3.2 0 0 1-.87-.865c-.075-.112-.172-.194-.315-.182" />
            </g>
            <defs>
              <clipPath id="a">
                <path fill="#fff" d="M0 .382h20.748v20H0z" />
              </clipPath>
            </defs>
          </svg>
        </div>
      );
    case "ai-blue-star":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 21 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath={`url(#id_${randomId})`} fill="#865EC3">
              <path d="M16.098 12.34a.33.33 0 0 1-.2.325c-.255.119-.515.231-.773.345l-.646.283-.754.327-.746.326c-.253.11-.506.225-.761.33a4 4 0 0 0-1.796 1.43c-.213.306-.363.642-.508.982-.157.368-.323.732-.483 1.099l-.477 1.101q-.215.492-.432.983c-.046.105-.084.214-.139.315a.35.35 0 0 1-.347.195c-.167-.01-.274-.11-.338-.264q-.221-.517-.445-1.033l-.376-.888q-.216-.498-.433-.992l-.36-.832a3.8 3.8 0 0 0-.881-1.238 4 4 0 0 0-1.167-.766c-.439-.19-.873-.391-1.31-.585q-.715-.314-1.43-.625l-1.044-.46c-.294-.132-.324-.452-.126-.623.092-.08.22-.121.334-.172q.444-.198.892-.39l.87-.377.746-.327c.253-.11.505-.226.762-.329.743-.298 1.387-.729 1.87-1.377.218-.294.39-.614.53-.951.123-.292.256-.579.382-.869l.376-.87.378-.86.328-.755q.067-.153.14-.305c.072-.147.197-.197.354-.188.155.009.253.095.313.23l.546 1.245.476 1.102q.239.55.485 1.098c.115.254.228.511.363.755.236.427.558.784.94 1.087.296.235.62.419.968.566.33.14.655.29.983.433.33.144.663.283.994.428l1.09.481q.315.139.633.271c.13.055.218.185.219.34m-4.404-.615c-.001-.157-.08-.263-.218-.33-.113-.056-.228-.106-.339-.166a4.9 4.9 0 0 1-1.264-.978 4.9 4.9 0 0 1-.865-1.323.358.358 0 0 0-.512-.175c-.176.106-.23.3-.127.498.124.238.247.477.386.706.329.539.754.994 1.25 1.384.354.278.74.502 1.147.694.257.121.54-.038.542-.31m9.054-6.721c0 .155-.097.209-.2.254-.478.21-.96.415-1.439.625-.297.13-.599.252-.884.405-.41.22-.724.547-.92.973-.229.498-.443 1.002-.664 1.504q-.169.384-.341.767c-.038.085-.103.139-.202.138-.1 0-.162-.06-.199-.144-.159-.367-.313-.736-.472-1.103-.167-.388-.324-.782-.51-1.16a2.1 2.1 0 0 0-.978-.984c-.408-.196-.826-.373-1.24-.558q-.55-.247-1.103-.492c-.088-.039-.143-.104-.145-.198-.002-.1.057-.17.146-.208q.49-.21.979-.422c.325-.142.648-.291.974-.43.24-.103.476-.21.684-.371.303-.234.54-.52.697-.871q.325-.729.643-1.46l.32-.739c.039-.09.106-.149.205-.15.096 0 .165.053.206.146q.248.578.504 1.153c.18.407.348.82.55 1.215.226.44.585.754 1.035.96q.554.25 1.112.492l1.094.474c.086.038.147.101.149.184M16.23 3.543a.32.32 0 0 0-.317.187.35.35 0 0 0 .016.354q.26.412.621.736c.199.176.401.35.645.464.165.078.335.024.44-.131a.35.35 0 0 0-.05-.44c-.05-.047-.112-.083-.17-.123a3.2 3.2 0 0 1-.87-.865c-.075-.112-.172-.194-.315-.182" />
            </g>
            <defs>
              <clipPath id={`id_${randomId}`}>
                <path fill="#fff" d="M0 .382h20.748v20H0z" />
              </clipPath>
            </defs>
          </svg>
        </div>
      );

    case "send-email":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.745 2.242a63 63 0 0 1 3.353 0h.047c.943.025 1.72.044 2.345.153q.347.059.656.166a.6.6 0 0 1 .156.06c.323.134.614.321.879.587.468.47.693 1.017.806 1.67.107.614.123 1.37.143 2.287v.047c.009.384.012.656.01.955a.62.62 0 0 1-.634.61.63.63 0 0 1-.615-.637c.002-.28-.001-.538-.01-.901-.01-.469-.018-.865-.034-1.206-.012-.254-.018-.38-.11-.431s-.205.013-.43.14L9.659 7.244c-.812.46-1.499.759-2.237.759s-1.425-.298-2.238-.759l-2.647-1.5c-.225-.128-.338-.192-.43-.141-.092.05-.098.177-.11.43-.016.342-.025.739-.035 1.207-.013.606-.013.92 0 1.526.02.975.036 1.637.125 2.146.083.48.223.765.46 1.004.236.236.525.378 1.02.464.525.091 1.208.11 2.21.135.363.01.698.016 1.021.02a.63.63 0 0 1 .624.627c0 .344-.28.624-.624.62-.333-.003-.678-.01-1.053-.02H5.7c-.944-.024-1.72-.044-2.345-.152-.664-.116-1.22-.341-1.691-.813-.469-.47-.693-1.017-.807-1.67-.107-.616-.123-1.373-.143-2.29V8.79a31 31 0 0 1 0-1.579v-.047c.02-.916.036-1.673.142-2.287.114-.653.338-1.2.807-1.67.47-.473 1.027-.698 1.69-.813.626-.109 1.402-.128 2.346-.152z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8.672 12.066a.625.625 0 0 1 0-1.25h2.812v-.371c0-.11 0-.245.014-.355v-.002c.01-.08.055-.44.409-.61.354-.173.666.016.734.057l.002.001c.096.058.203.142.29.21l.02.016c.235.184.537.423.782.66.122.12.247.255.347.4.088.127.215.346.215.616 0 .269-.127.488-.215.616-.1.144-.225.28-.347.399a10 10 0 0 1-.782.66l-.02.015a3 3 0 0 1-.29.21l-.002.002c-.068.04-.38.23-.735.058-.353-.172-.398-.532-.408-.61v-.003a3 3 0 0 1-.014-.355v-.364z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "arrow-down-drop":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16.41 10.5c.525 0 .787.568.416.9l-4.41 3.946a.64.64 0 0 1-.833 0L7.173 11.4c-.37-.332-.108-.9.417-.9z"
              fill="#455245"
            />
          </svg>
        </div>
      );

    case "square-warn":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 25 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M12.557 2.25c2.19 0 3.912 0 5.255.18 1.377.186 2.469.573 3.327 1.43.858.86 1.245 1.951 1.43 3.328.181 1.343.181 3.064.181 5.255v.114c0 2.19 0 3.912-.18 5.255-.186 1.377-.573 2.469-1.43 3.327-.86.858-1.951 1.245-3.328 1.43-1.343.181-3.064.181-5.255.181h-.114c-2.19 0-3.912 0-5.255-.18-1.377-.186-2.469-.573-3.327-1.43-.858-.86-1.245-1.951-1.43-3.328-.181-1.343-.181-3.064-.181-5.255v-.114c0-2.19 0-3.912.18-5.255.186-1.377.573-2.469 1.43-3.327.86-.858 1.951-1.245 3.328-1.43 1.343-.181 3.064-.181 5.255-.181z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.182 11.027c.247.034.589.122.879.412s.379.632.412.88c.027.204.027.442.027.642V17a1 1 0 1 1-2 0v-4a1 1 0 1 1 0-2h.04c.2 0 .437 0 .642.027"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.5 8c0-.552.446-1 .995-1h.01c.55 0 .995.448.995 1s-.446 1-.995 1h-.01a1 1 0 0 1-.995-1"
              fill="#898F8A"
            />
          </svg>
        </div>
      );
    case "green-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 7.885A3.385 3.385 0 0 1 7.385 4.5h9.23A3.385 3.385 0 0 1 20 7.885v9.23a3.385 3.385 0 0 1-3.385 3.385h-9.23A3.385 3.385 0 0 1 4 17.115z"
              fill="#17AA5C"
              stroke="#E6E6E6"
              strokeWidth="2"
            />
          </svg>
        </div>
      );
    case "arrow-right":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.375 4.25s4.25 3.13 4.25 4.25-4.25 4.25-4.25 4.25"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "form-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.541 1.287c-.895-.12-2.043-.12-3.503-.12s-2.684 0-3.58.12c-.917.123-1.645.381-2.218.954-.572.572-.83 1.3-.953 2.218-.12.895-.12 2.119-.12 3.58s0 2.607.12 3.502c.123.918.381 1.646.953 2.218.573.572 1.3.83 2.219.954.895.12 2.118.12 3.579.12 1.46 0 2.608 0 3.503-.12.918-.123 1.646-.381 2.218-.954.572-.572.83-1.3.954-2.218.12-.895.12-2.042.12-3.503 0-1.46 0-2.684-.12-3.58-.124-.917-.382-1.645-.954-2.217s-1.3-.83-2.218-.954M4.333 4a.667.667 0 1 0 0 1.333H5A.667.667 0 0 0 5 4zm3.334 0a.667.667 0 1 0 0 1.333h4a.667.667 0 1 0 0-1.333zM4.333 7.333a.667.667 0 1 0 0 1.334H5a.667.667 0 0 0 0-1.334zm3.334 0a.667.667 0 1 0 0 1.334h4a.667.667 0 1 0 0-1.334zm-3.334 3.334a.667.667 0 1 0 0 1.333H5a.667.667 0 0 0 0-1.333zm3.334 0a.667.667 0 1 0 0 1.333h4a.667.667 0 0 0 0-1.333z"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "image-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8.05 1h-.1c-1.45 0-2.607 0-3.514.122-.936.126-1.705.392-2.313 1-.609.609-.875 1.378-1.001 2.314C1 5.343 1 6.5 1 7.95v.1c0 1.45 0 2.607.122 3.513.126.937.392 1.706 1 2.314.609.608 1.378.875 2.314 1.001C5.343 15 6.5 15 7.95 15h.1c1.45 0 2.607 0 3.513-.122.937-.126 1.706-.393 2.314-1 .608-.609.875-1.378 1.001-2.315C15 10.657 15 9.5 15 8.05v-.1c0-1.45 0-2.607-.122-3.514-.126-.936-.393-1.705-1-2.313-.609-.609-1.378-.875-2.315-1.001C10.657 1 9.5 1 8.05 1M3.667 5a1.333 1.333 0 1 1 2.666 0 1.333 1.333 0 0 1-2.666 0m.948 8.557a6 6 0 0 1-.233-.036c1.27-1.536 2.564-3.088 4.017-4.062.84-.564 1.704-.912 2.617-.954.8-.038 1.677.157 2.648.703-.007.901-.03 1.605-.107 2.178-.106.788-.303 1.23-.622 1.548-.32.32-.76.517-1.549.623-.807.108-1.874.11-3.386.11-1.511 0-2.578-.002-3.385-.11"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "cmd-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.542 1.287c-.896-.12-2.043-.12-3.504-.12h-.076c-1.46 0-2.607 0-3.503.12-.918.123-1.646.381-2.218.954-.572.572-.83 1.3-.954 2.218-.12.895-.12 2.042-.12 3.503v.076c0 1.46 0 2.608.12 3.503.124.918.382 1.646.954 2.218s1.3.83 2.218.954c.896.12 2.043.12 3.503.12h.076c1.46 0 2.608 0 3.504-.12.917-.123 1.646-.381 2.218-.954.572-.572.83-1.3.953-2.218.12-.895.12-2.042.12-3.503v-.076c0-1.46 0-2.608-.12-3.503-.123-.918-.381-1.646-.953-2.218s-1.3-.83-2.218-.954m-.875 3.546a.5.5 0 0 0 0 1c.123 0 .244.106.244.262v.828c0 .33.128.65.36.887l.185.19-.185.19c-.232.237-.36.557-.36.887v.828c0 .156-.12.262-.244.262a.5.5 0 1 0 0 1c.698 0 1.244-.577 1.244-1.262v-.828c0-.073.028-.14.075-.189l.263-.27a.887.887 0 0 0 0-1.237l-.263-.269a.27.27 0 0 1-.075-.19v-.827c0-.685-.546-1.262-1.244-1.262m-4.833.5a.5.5 0 0 0-.5-.5c-.699 0-1.244.577-1.244 1.262v.828a.27.27 0 0 1-.076.189l-.263.27a.89.89 0 0 0 0 1.237l.263.269a.27.27 0 0 1 .076.19v.827c0 .685.545 1.262 1.244 1.262a.5.5 0 0 0 0-1 .253.253 0 0 1-.244-.262v-.828c0-.33-.128-.65-.36-.887L4.545 8l.185-.19c.232-.237.36-.557.36-.887v-.828c0-.156.12-.262.244-.262a.5.5 0 0 0 .5-.5m.833 2a.667.667 0 0 0 0 1.334h.006a.667.667 0 0 0 0-1.334zm2.66 0a.667.667 0 0 0 0 1.334h.007a.667.667 0 1 0 0-1.334z"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "custom-code-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.864 4.86a.667.667 0 0 0-.003.943l1.226 1.234c.272.272.427.43.522.556q.038.05.05.074l-.05.073c-.095.126-.25.284-.522.557L10.861 9.53a.667.667 0 0 0 .945.94l1.227-1.233.027-.027c.234-.236.455-.458.611-.664.174-.23.33-.515.33-.88 0-.364-.156-.65-.33-.879a7 7 0 0 0-.611-.663l-.027-.027-1.227-1.234a.667.667 0 0 0-.942-.002M5.137 4.86c.26.26.262.682.002.943L3.913 7.037c-.271.272-.426.43-.522.556l-.05.074q.014.023.05.073c.096.126.25.284.522.557L5.139 9.53a.667.667 0 1 1-.945.94L2.967 9.237l-.026-.027a7 7 0 0 1-.612-.664C2.155 8.316 2 8.031 2 7.666c0-.364.155-.65.329-.879a7 7 0 0 1 .612-.663l.026-.027 1.227-1.234a.667.667 0 0 1 .943-.002"
              fill="#fff"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.866 2.03c.351.11.547.484.438.836L6.97 13.532a.667.667 0 1 1-1.272-.397L9.03 2.468a.667.667 0 0 1 .835-.437"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "alert-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.94 7.634a5.067 5.067 0 0 1 10.12 0l.015.332c.015.36.028.675.093.976.079.36.223.643.517.864.513.384.815.988.815 1.63 0 .92-.725 1.73-1.7 1.73H3.2c-.975 0-1.7-.81-1.7-1.73 0-.642.302-1.246.815-1.63.294-.221.438-.504.517-.864.065-.301.078-.615.093-.976z"
              fill="#fff"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.02.916c.296-.194.658-.25.98-.25s.684.056.98.25c.33.216.52.565.52 1 0 .398-.155.813-.392 1.131-.232.313-.614.62-1.108.62s-.876-.307-1.108-.62a1.96 1.96 0 0 1-.392-1.13c0-.436.19-.785.52-1M6 12c.368 0 .666.299.666.667a1.333 1.333 0 1 0 2.667 0 .667.667 0 1 1 1.333 0 2.667 2.667 0 0 1-5.333 0c0-.368.298-.667.667-.667"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "emailjounrney-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.789 1.858a65 65 0 0 0-3.577 0l-.05.001c-1.006.025-1.834.046-2.5.162-.71.123-1.302.363-1.804.867-.5.5-.74 1.084-.86 1.781-.114.655-.131 1.462-.152 2.439l-.001.05a33 33 0 0 0 0 1.684v.05c.022.977.039 1.784.152 2.439.122.697.36 1.28.86 1.781.503.504 1.096.744 1.804.867.667.116 1.495.137 2.502.162l.05.001c1.303.033 2.272.033 3.576 0l.05-.001c1.006-.025 1.834-.046 2.501-.162.708-.123 1.301-.363 1.804-.867.5-.5.739-1.084.86-1.781.114-.655.13-1.462.152-2.439v-.05c.015-.665.015-1.019 0-1.684v-.05c-.021-.977-.039-1.784-.152-2.439-.121-.697-.36-1.28-.86-1.781a2.8 2.8 0 0 0-.937-.625.7.7 0 0 0-.167-.064 4.3 4.3 0 0 0-.7-.178c-.667-.116-1.495-.137-2.501-.162zM13.787 5.9c-.013-.27-.02-.405-.117-.46-.098-.053-.218.015-.459.151l-2.824 1.6C9.521 7.682 8.788 8 8.001 8s-1.52-.318-2.387-.809l-2.824-1.6c-.24-.136-.36-.204-.459-.15-.098.054-.104.189-.117.46-.017.364-.027.786-.037 1.285-.014.647-.014.981 0 1.628.022 1.04.039 1.745.133 2.289.09.511.238.816.491 1.07.252.252.56.403 1.089.495.558.097 1.287.117 2.356.144a64 64 0 0 0 3.51 0c1.068-.027 1.797-.047 2.356-.144.528-.092.837-.243 1.088-.495.254-.255.402-.559.491-1.07.095-.543.111-1.25.134-2.29.014-.646.014-.98 0-1.627-.011-.499-.02-.921-.038-1.286"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "payment-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8 .833c-.432 0-.742.273-.906.438-.07.069-.133.15-.198.232-.122.154-.247.312-.413.4-.177.094-.398.03-.588-.024l-.098-.027c-.199-.052-.501-.13-.822-.088a.86.86 0 0 0-.464.19.51.51 0 0 0-.17.475c.03.171.135.312.24.445l.594.766.027.035c.144.186.29.375.482.516.15.11.342.142.529.142h3.573c.187 0 .378-.031.529-.142.192-.14.337-.33.482-.516l.026-.035.595-.766c.104-.133.21-.274.24-.445a.51.51 0 0 0-.17-.476.86.86 0 0 0-.464-.189c-.321-.042-.624.036-.822.088l-.098.027c-.19.054-.412.118-.589.024-.165-.088-.29-.246-.413-.4a3 3 0 0 0-.197-.232c-.164-.165-.474-.438-.906-.438m6.289 10.43a10.65 10.65 0 0 0-3.066-5.854c-.067-.065-.1-.098-.175-.152a1.6 1.6 0 0 0-.602-.244C10.354 5 10.288 5 10.156 5H5.842c-.131 0-.197 0-.289.013a1.6 1.6 0 0 0-.602.244c-.07.05-.131.109-.193.168a10.66 10.66 0 0 0-3.048 5.839c-.189 1.13.248 2.123.998 2.816.742.686 1.795 1.087 2.893 1.087h4.796c1.098 0 2.151-.4 2.894-1.087.75-.693 1.187-1.685.998-2.816M8.44 7.87a.5.5 0 0 0-1 0v.076c-.259.06-.497.168-.698.316-.325.24-.577.611-.577 1.067 0 .388.14.764.51 1.013.328.221.77.294 1.265.294.436 0 .663.067.77.137.063.041.122.101.122.304 0 .148-.053.226-.165.294-.143.086-.388.147-.727.147-.355 0-.632-.117-.777-.247a.5.5 0 0 0-.667.745c.251.225.582.379.944.452v.069a.5.5 0 0 0 1 0v-.056c.264-.04.52-.12.742-.253.39-.235.65-.627.65-1.151 0-.469-.174-.88-.575-1.141-.356-.233-.825-.3-1.317-.3-.431 0-.628-.07-.706-.123-.036-.024-.069-.052-.069-.184 0-.063.034-.162.17-.263.137-.1.349-.178.605-.178.357 0 .61.147.715.284a.5.5 0 0 0 .797-.605c-.238-.313-.603-.526-1.012-.621z"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "social-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.54 1.287c-.895-.12-2.042-.12-3.503-.12-1.46 0-2.683 0-3.579.12-.918.123-1.646.381-2.218.954-.572.572-.83 1.3-.954 2.218-.12.895-.12 2.119-.12 3.58s0 2.607.12 3.502c.124.918.382 1.646.954 2.218s1.3.83 2.218.954c.896.12 2.119.12 3.58.12s2.607 0 3.503-.12c.917-.123 1.646-.381 2.218-.954.572-.572.83-1.3.953-2.218.12-.895.12-2.042.12-3.503 0-1.46 0-2.684-.12-3.58-.123-.917-.381-1.645-.953-2.217s-1.3-.83-2.218-.954M4.334 4a.667.667 0 0 0 0 1.333H5A.667.667 0 1 0 5 4zm3.333 0a.667.667 0 1 0 0 1.333h4a.667.667 0 1 0 0-1.333zM4.333 7.333a.667.667 0 0 0 0 1.334h.666a.667.667 0 1 0 0-1.334zm3.333 0a.667.667 0 1 0 0 1.334h4a.667.667 0 1 0 0-1.334zm-3.333 3.334a.667.667 0 1 0 0 1.333h.666a.667.667 0 0 0 0-1.333zm3.333 0a.667.667 0 1 0 0 1.333h4a.667.667 0 0 0 0-1.333z"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "selected-bulbon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.198 10.67H5.801c-.074 0-.15 0-.214.003a.9.9 0 0 0-.272.057.857.857 0 0 0-.497 1.025c.016.063.04.137.063.21.082.257.166.524.273.7.162.266.392.481.666.62l.059.296c.06.307.115.584.247.816.202.357.533.632.934.765.264.086.63.086.938.085.31.001.675.002.939-.085.401-.133.732-.408.934-.765.132-.232.186-.51.247-.816l.059-.295a1.66 1.66 0 0 0 .668-.622c.106-.175.191-.442.272-.698.024-.074.047-.148.064-.211a.857.857 0 0 0-.497-1.025.9.9 0 0 0-.272-.057c-.065-.004-.14-.004-.214-.004M8.88 13.458H7.117c.056.27.075.33.098.37a.45.45 0 0 0 .249.208c.04.013.104.02.534.02s.495-.007.535-.02a.45.45 0 0 0 .249-.208c.023-.04.042-.1.098-.37"
              fill="#fff"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8 4.417c-2.006 0-3.667 1.683-3.667 3.804 0 .57.12 1.108.336 1.591a.667.667 0 0 1-1.219.542A5.2 5.2 0 0 1 3 8.221c0-2.818 2.22-5.138 5-5.138s5 2.32 5 5.138c0 .76-.16 1.482-.45 2.133a.667.667 0 1 1-1.219-.542 3.9 3.9 0 0 0 .336-1.591c0-2.121-1.661-3.804-3.667-3.804"
              fill="#fff"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8 .75c.368 0 .666.298.666.667v.666a.667.667 0 1 1-1.333 0v-.666c0-.369.299-.667.667-.667m5.185 2.148c.26.26.26.682 0 .943l-.472.471a.667.667 0 1 1-.942-.943l.471-.471c.26-.26.682-.26.943 0m-10.37 0c.26-.26.682-.26.943 0l.471.472a.667.667 0 0 1-.943.942l-.471-.471a.667.667 0 0 1 0-.943M.667 8.083c0-.368.298-.666.666-.666H2A.667.667 0 1 1 2 8.75h-.667a.667.667 0 0 1-.666-.667m12.666 0c0-.368.299-.666.667-.666h.666a.667.667 0 1 1 0 1.333H14a.667.667 0 0 1-.667-.667"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "email":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 41 41"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 8a8 8 0 0 1 8-8h25a8 8 0 0 1 8 8v25a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z"
              fill={iconFillColor}
              fillOpacity=".1"
            />
            <path
              d="M9.768 19.162c.03-1.466.057-2.677.227-3.658l2.249 1.157c-.1-.036-.178-.038-.248 0-.147.081-.156.284-.176.69a78 78 0 0 0-.056 1.928c-.02.97-.02 1.471 0 2.441.033 1.56.059 2.62.2 3.434.134.768.356 1.224.737 1.605.377.378.84.605 1.633.743.838.145 1.931.175 3.534.216 1.922.048 3.342.048 5.264 0 1.603-.04 2.696-.07 3.534-.216.794-.138 1.256-.365 1.633-.743.38-.381.603-.837.737-1.605.141-.815.167-1.874.2-3.434.02-.97.02-1.471 0-2.44-.016-.75-.03-1.383-.056-1.93-.02-.405-.03-.608-.176-.69-.07-.038-.148-.035-.248.001l2.249-1.157c.17.981.196 2.192.227 3.658l.002.075c.021.998.021 1.528 0 2.526l-.002.075c-.03 1.465-.057 2.676-.227 3.658-.182 1.045-.54 1.92-1.29 2.672-.754.755-1.643 1.115-2.706 1.3-1 .174-2.242.205-3.752.243l-.075.002a98 98 0 0 1-5.364 0l-.075-.002c-1.51-.038-2.751-.069-3.752-.243-1.063-.185-1.952-.545-2.706-1.3-.75-.751-1.108-1.627-1.29-2.672-.17-.982-.196-2.192-.227-3.658l-.002-.075a50 50 0 0 1 0-2.526z"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M17.819 11.287c1.955-.05 3.408-.05 5.364 0l.075.002c1.51.037 2.751.069 3.752.243q.555.094 1.05.266.131.03.25.096c.516.214.982.513 1.406.938.749.751 1.108 1.627 1.29 2.672l-2.25 1.157c-.11.04-.25.119-.44.226l-4.235 2.4c-1.3.736-2.4 1.213-3.58 1.213-1.182 0-2.28-.477-3.58-1.213l-4.236-2.4a3 3 0 0 0-.44-.226l-2.249-1.157c.182-1.045.54-1.92 1.29-2.672.754-.756 1.643-1.116 2.706-1.3 1-.174 2.242-.206 3.752-.243z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "clear-btn":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            aria-hidden="true"
            height={iconHeight}
            viewBox="0 0 24 24"
            width={iconWidth}
          >
            <path
              d="M12 2a10 10 0 1 0 10 10A10.016 10.016 0 0 0 12 2m3.36 12.3a.754.754 0 0 1 0 1.06.75.75 0 0 1-1.06 0l-2.3-2.3-2.3 2.3a.75.75 0 0 1-1.06 0 .754.754 0 0 1 0-1.06l2.3-2.3-2.3-2.3A.75.75 0 0 1 9.7 8.64l2.3 2.3 2.3-2.3a.75.75 0 0 1 1.06 1.06l-2.3 2.3z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "cancel-circle":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 133 134"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M66.5 7.427c32.901 0 59.573 26.672 59.573 59.573S99.401 126.573 66.5 126.573 6.927 99.901 6.927 67 33.599 7.427 66.5 7.427"
              fill="#E83F5B"
            />
            <path
              d="M79.628 46.077a5.54 5.54 0 0 1 7.792 7.793l-.379.422L74.33 66.998l12.707 12.707.384.423a5.542 5.542 0 0 1-7.798 7.792l-.422-.378-12.702-12.707-12.701 12.707a5.541 5.541 0 0 1-7.836-7.837l12.7-12.707-12.706-12.706-.379-.422a5.54 5.54 0 0 1 7.793-7.793l.422.378 12.707 12.707 12.707-12.707z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "analytics-free":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 19 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g opacity=".4" stroke={iconStrokeColor}>
              <path
                d="M4.542 13.458v-3.166M8.5 13.458V5.542m3.958 7.916v-4.75"
                strokeLinecap="round"
              />
              <path
                d="M.98 9.5c0-3.545 0-5.318 1.1-6.42 1.102-1.1 2.875-1.1 6.42-1.1s5.318 0 6.42 1.1c1.1 1.102 1.1 2.875 1.1 6.42s0 5.318-1.1 6.42c-1.102 1.1-2.875 1.1-6.42 1.1s-5.318 0-6.42-1.1C.98 14.817.98 13.045.98 9.5Z"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>
      );
    case "disable-delete":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            opacity="0.2"
          >
            <path
              d="m13.813 4.396-.285 4.608M3.188 4.396l.428 7.1c.11 1.82.164 2.729.619 3.383.225.323.514.596.85.8.476.291 1.064.378 1.998.404"
              stroke={iconStrokeColor}
              strokeLinecap="round"
            />
            <path
              d="m14.167 11.125-4.959 4.958m4.959 0-4.959-4.958"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2.125 4.396h12.75m-3.502 0-.484-.998c-.321-.662-.482-.994-.759-1.2a1.4 1.4 0 0 0-.194-.122c-.307-.16-.675-.16-1.412-.16-.754 0-1.132 0-1.444.167q-.104.055-.197.126c-.28.215-.437.559-.75 1.246l-.429.94"
              stroke={iconStrokeColor}
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "cancel-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m23.75 6.25-17.5 17.5m0-17.5 17.5 17.5"
              stroke={iconStrokeColor}
              strokeWidth="1.875"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "mail-right-arrow":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 41 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 8.5C0 4.08172 3.58172 0.5 8 0.5H33C37.4183 0.5 41 4.08172 41 8.5V33.5C41 37.9183 37.4183 41.5 33 41.5H8C3.58172 41.5 0 37.9183 0 33.5V8.5Z"
              fill={iconFillColor}
              fillOpacity="0.1"
            />
            <path
              opacity="0.4"
              d="M17.6927 11.7868C19.6485 11.7377 21.1015 11.7377 23.0573 11.7868L23.1321 11.7887C24.6415 11.8265 25.8834 11.8577 26.8843 12.0318C27.2546 12.0963 27.6039 12.182 27.9337 12.2983C28.0214 12.3189 28.1055 12.3512 28.184 12.3941C28.6999 12.608 29.1662 12.9076 29.5896 13.3322C30.3391 14.0838 30.6979 14.9596 30.8797 16.0054C31.0503 16.9869 31.0761 18.1982 31.1074 19.6641L31.109 19.7395C31.1221 20.3529 31.1271 20.7895 31.1241 21.2665C31.1207 21.8185 30.6618 22.2564 30.11 22.2447C29.5583 22.2329 29.1228 21.7759 29.1259 21.2239C29.1283 20.777 29.1234 20.3637 29.1109 19.7821C29.0949 19.0327 29.0808 18.3988 29.0547 17.8521C29.0354 17.4465 29.0257 17.2437 28.8789 17.1627C28.732 17.0817 28.5515 17.184 28.1905 17.3886L23.9547 19.7894C22.6551 20.526 21.556 21.0027 20.3748 21.0027C19.1936 21.0027 18.0945 20.526 16.7949 19.7894L12.5594 17.3889C12.1984 17.1842 12.0179 17.0819 11.8711 17.1629C11.7242 17.2439 11.7146 17.4467 11.6952 17.8523C11.6692 18.399 11.655 19.0328 11.639 19.7821C11.6183 20.7519 11.6183 21.2536 11.639 22.2234C11.6724 23.7839 11.6976 24.8432 11.8393 25.6584C11.9728 26.4261 12.1954 26.8822 12.5762 27.2641C12.9531 27.6421 13.4153 27.8686 14.2085 28.0066C15.0467 28.1525 16.14 28.1824 17.7429 28.2227C18.3243 28.2373 18.8596 28.2474 19.3768 28.2532C19.928 28.2594 20.3748 28.7058 20.3748 29.2572C20.3748 29.8085 19.928 30.256 19.3768 30.2499C18.8433 30.2441 18.2916 30.2337 17.6927 30.2187L17.6179 30.2168C16.1085 30.1789 14.8666 30.1478 13.8657 29.9736C12.8033 29.7888 11.9138 29.4288 11.1604 28.6733C10.4109 27.9217 10.0521 27.0459 9.87028 26.0001C9.69967 25.0185 9.67385 23.8073 9.6426 22.3414L9.64099 22.266C9.61968 21.2678 9.61967 20.7377 9.64098 19.7395L9.64259 19.6641C9.67383 18.1981 9.69965 16.9869 9.87026 16.0054C10.0521 14.9596 10.4109 14.0838 11.1604 13.3322C11.9138 12.5767 12.8033 12.2167 13.8656 12.0318C14.8666 11.8577 16.1085 11.8265 17.6179 11.7887L17.6927 11.7868Z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M22.375 27.5059C21.8227 27.5059 21.375 27.0581 21.375 26.5059C21.375 25.9536 21.8227 25.5059 22.375 25.5059H26.875V24.9116C26.8749 24.736 26.8747 24.5203 26.8968 24.3439L26.8972 24.3405C26.913 24.2141 26.9848 23.638 27.5504 23.3637C28.1172 23.0887 28.6174 23.3907 28.7256 23.456L28.7296 23.4584C28.8826 23.5506 29.0535 23.6848 29.1941 23.7951L29.2243 23.8188C29.6001 24.1135 30.0844 24.4954 30.4754 24.8759C30.6705 25.0657 30.8717 25.283 31.0306 25.5139C31.1718 25.7191 31.375 26.0693 31.375 26.5C31.375 26.9307 31.1718 27.2809 31.0306 27.4861C30.8717 27.717 30.6705 27.9343 30.4754 28.1241C30.0844 28.5046 29.6001 28.8865 29.2243 29.1812L29.1941 29.2049C29.0535 29.3152 28.8826 29.4494 28.7296 29.5416L28.7256 29.544C28.6174 29.6093 28.1172 29.9113 27.5504 29.6363C26.9848 29.362 26.913 28.7859 26.8972 28.6595L26.8968 28.6561C26.8747 28.4797 26.8749 28.264 26.875 28.0884V27.5059H22.375Z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "user-with-background":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 42 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M.5 8.5a8 8 0 0 1 8-8h25a8 8 0 0 1 8 8v25a8 8 0 0 1-8 8h-25a8 8 0 0 1-8-8z"
              fill={iconFillColor}
              fillOpacity=".2"
            />
            <path
              d="M26.806 23.837q.177.104.423.242c.713.402 1.79 1.01 2.529 1.733.461.452.9 1.047.98 1.777.084.776-.254 1.504-.933 2.15-1.172 1.117-2.577 2.011-4.396 2.011h-8.818c-1.818 0-3.224-.894-4.396-2.01-.678-.647-1.017-1.375-.932-2.151.08-.73.518-1.325.98-1.777.738-.723 1.816-1.33 2.528-1.733.163-.091.307-.173.423-.242a11.41 11.41 0 0 1 11.612 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M15.75 15.5a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "clock":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            opacity="1"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 8v4l2.5 2.5"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "arrow-right-tail":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 25 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16.5 12.5h-12m8-4s4 2.946 4 4-4 4-4 4"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "user-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 41 41"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 8a8 8 0 0 1 8-8h25a8 8 0 0 1 8 8v25a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z"
              fill="#e83f5b"
              fillOpacity=".2"
            />
            <path
              d="M26.306 23.337q.177.104.423.242c.713.402 1.79 1.01 2.529 1.733.461.452.9 1.047.98 1.777.084.776-.254 1.504-.933 2.15-1.172 1.117-2.577 2.011-4.396 2.011h-8.818c-1.818 0-3.224-.894-4.396-2.01-.678-.647-1.017-1.375-.932-2.151.08-.73.518-1.325.98-1.777.738-.723 1.816-1.33 2.528-1.733.163-.091.307-.173.423-.242a11.41 11.41 0 0 1 11.612 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M15.25 15a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "diamond-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M9.233 2.25h5.534c.76 0 1.268 0 1.756.119q.332.081.645.215c.462.199.857.503 1.437.95l.07.054.032.024c1.046.806 1.875 1.444 2.485 2.016.623.585 1.082 1.159 1.323 1.859.198.575.272 1.181.218 1.785-.067.737-.379 1.396-.848 2.096-.457.683-1.113 1.475-1.937 2.47L15.89 18.74c-.737.89-1.342 1.62-1.898 2.122-.583.526-1.209.889-1.992.889s-1.409-.363-1.992-.89c-.556-.5-1.161-1.231-1.898-2.12L4.052 13.84c-.824-.996-1.48-1.788-1.937-2.471-.47-.7-.781-1.359-.848-2.096-.054-.604.02-1.21.218-1.785.24-.7.7-1.274 1.323-1.859.61-.572 1.439-1.21 2.485-2.016l.032-.024.07-.055c.58-.446.975-.75 1.437-.949q.313-.134.645-.215c.488-.12.996-.12 1.756-.119"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.25 8.5a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1-.75-.75"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "stars":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M10 2.25c.345 0 .625.336.625.75 0 2.006.842 4.075 2.16 5.657 1.32 1.582 3.043 2.593 4.715 2.593.345 0 .625.336.625.75s-.28.75-.625.75c-1.672 0-3.396 1.01-4.714 2.593s-2.161 3.65-2.161 5.657c0 .414-.28.75-.625.75s-.625-.336-.625-.75c0-2.006-.842-4.075-2.16-5.657C5.894 13.76 4.171 12.75 2.5 12.75c-.345 0-.625-.336-.625-.75s.28-.75.625-.75c1.672 0 3.396-1.01 4.714-2.593S9.375 5.007 9.375 3c0-.414.28-.75.625-.75"
              fill="url(#a)"
            />
            <path
              d="M16.042 1.25c.178 0 .332.148.37.356l.196 1.04c.133.71.595 1.264 1.187 1.424l.866.235c.174.047.297.232.297.445s-.123.398-.296.445l-.867.235c-.592.16-1.054.714-1.187 1.424l-.195 1.04c-.04.208-.193.356-.371.356s-.332-.148-.372-.356l-.195-1.04c-.133-.71-.595-1.264-1.187-1.424l-.866-.235c-.174-.047-.297-.232-.297-.445s.123-.398.297-.445l.866-.235c.592-.16 1.054-.714 1.187-1.424l.196-1.04c.039-.208.193-.356.37-.356"
              fill="url(#b)"
            />
            <path
              d="M3.958 15.75c.178 0 .332.148.371.356l.196 1.04c.133.71.595 1.264 1.186 1.424l.867.235c.174.047.297.232.297.445s-.123.398-.297.445l-.867.235c-.591.16-1.053.714-1.187 1.424l-.195 1.04c-.039.208-.193.356-.37.356-.179 0-.333-.148-.372-.356l-.195-1.04c-.133-.71-.595-1.264-1.187-1.424l-.867-.235c-.173-.047-.296-.232-.296-.445s.123-.398.296-.445l.867-.235c.592-.16 1.054-.714 1.187-1.424l.195-1.04c.04-.208.193-.356.371-.356"
              fill="url(#c)"
            />
            <defs>
              <linearGradient
                id="a"
                x1="1.875"
                y1="-5.759"
                x2="24.928"
                y2="-.519"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#17AA5C" />
                <stop offset=".845" stopColor="#2DDF81" />
                <stop offset="1" stopColor="#17AA5C" />
              </linearGradient>
              <linearGradient
                id="b"
                x1="13.125"
                y1="-1.625"
                x2="21.401"
                y2=".256"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#17AA5C" />
                <stop offset=".845" stopColor="#2DDF81" />
                <stop offset="1" stopColor="#17AA5C" />
              </linearGradient>
              <linearGradient
                id="c"
                x1="1.042"
                y1="12.875"
                x2="9.317"
                y2="14.756"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#17AA5C" />
                <stop offset=".845" stopColor="#2DDF81" />
                <stop offset="1" stopColor="#17AA5C" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );

    case "mail-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.235 2.322c-1.63-.04-2.84-.04-4.47 0l-.063.002c-1.258.031-2.292.057-3.127.202-.885.154-1.626.454-2.254 1.084-.625.626-.924 1.356-1.075 2.227-.142.817-.164 1.827-.19 3.048l-.001.063a42 42 0 0 0 0 2.104l.001.063c.026 1.221.048 2.23.19 3.048.151.871.45 1.601 1.075 2.227.628.63 1.37.93 2.254 1.084.835.145 1.87.17 3.127.202l.063.002c1.63.04 2.84.04 4.47 0l.062-.002c1.258-.031 2.293-.057 3.127-.202.886-.154 1.627-.454 2.255-1.084.624-.626.923-1.356 1.075-2.227.142-.818.163-1.827.19-3.048v-.063c.019-.831.019-1.273 0-2.104v-.063c-.026-1.221-.048-2.23-.19-3.048-.152-.871-.45-1.601-1.075-2.227a3.5 3.5 0 0 0-1.172-.782.8.8 0 0 0-.208-.08 5.4 5.4 0 0 0-.875-.222c-.834-.145-1.869-.17-3.127-.202zm4.998 5.053c-.016-.338-.024-.507-.147-.574-.122-.068-.272.018-.573.188l-3.53 2C11.9 9.603 10.984 10 10 10c-.985 0-1.9-.397-2.984-1.01l-3.53-2c-.3-.171-.45-.256-.573-.189-.122.068-.13.237-.146.574a64 64 0 0 0-.047 1.608 40 40 0 0 0 0 2.034c.028 1.3.049 2.182.167 2.862.111.64.296 1.02.614 1.337.314.315.7.504 1.36.619.699.121 1.61.146 2.945.18 1.602.04 2.785.04 4.387 0 1.336-.034 2.247-.059 2.946-.18.66-.115 1.046-.304 1.36-.619.317-.318.503-.698.614-1.337.118-.68.14-1.562.167-2.862.017-.808.017-1.226 0-2.034a64 64 0 0 0-.047-1.608"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "mail-send-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.583 8.854c0-.348-.003-1.05-.01-1.4-.047-2.171-.07-3.257-.871-4.061-.802-.805-1.917-.833-4.147-.889a82 82 0 0 0-4.11 0c-2.23.056-3.345.084-4.146.889-.802.804-.825 1.89-.871 4.061a49 49 0 0 0 0 2.09c.046 2.172.07 3.258.87 4.062.802.804 1.917.832 4.147.888q.853.022 1.7.025"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="m1.417 4.25 4.896 2.78c1.79 1.016 2.585 1.016 4.374 0l4.896-2.78"
              stroke={iconStrokeColor}
              strokeLinejoin="round"
            />
            <path
              d="M15.583 12.396H9.917m5.666 0c0-.496-1.412-1.423-1.77-1.771m1.77 1.77c0 .497-1.412 1.424-1.77 1.772"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "mail-send-01-fill":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M9.193 2.787c1.956-.05 3.409-.05 5.364 0l.075.002c1.51.038 2.751.069 3.752.243q.555.094 1.05.266a1 1 0 0 1 .25.096 4.3 4.3 0 0 1 1.406.938c.75.752 1.108 1.628 1.29 2.673.17.982.196 2.193.227 3.66l.002.075c.013.613.018 1.05.015 1.527a.99.99 0 0 1-1.014.978 1.01 1.01 0 0 1-.984-1.021c.002-.447-.003-.86-.015-1.442-.016-.75-.03-1.383-.056-1.93-.02-.406-.03-.608-.176-.69-.147-.08-.328.022-.689.227l-4.235 2.4c-1.3.737-2.399 1.214-3.58 1.214s-2.28-.477-3.58-1.214l-4.236-2.4c-.36-.205-.541-.307-.688-.226s-.156.284-.176.69a77 77 0 0 0-.056 1.93c-.02.969-.02 1.47 0 2.44.033 1.56.059 2.62.2 3.435.134.768.356 1.224.737 1.606.377.378.84.605 1.633.743.838.145 1.931.175 3.534.216.581.014 1.117.024 1.634.03.551.006.998.453.998 1.004a.99.99 0 0 1-.998.993c-.534-.006-1.085-.016-1.684-.031l-.075-.002c-1.51-.038-2.751-.07-3.752-.243-1.063-.185-1.952-.545-2.706-1.3-.75-.752-1.108-1.628-1.29-2.674-.17-.982-.196-2.193-.227-3.659l-.002-.075a50 50 0 0 1 0-2.527l.002-.075c.03-1.466.057-2.677.227-3.659.182-1.045.54-1.921 1.29-2.673.754-.755 1.643-1.115 2.706-1.3 1-.174 2.243-.205 3.752-.243z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M13.875 18.506a1 1 0 0 1 0-2h4.5v-.594c0-.176 0-.392.022-.568v-.003c.016-.127.088-.703.653-.977.567-.275 1.067.027 1.176.092l.004.002c.153.093.323.227.464.337l.03.024c.376.294.86.676 1.251 1.057.195.19.397.407.556.638.14.205.344.555.344.986s-.203.78-.344.986c-.16.231-.36.448-.556.638-.39.38-.875.763-1.25 1.057l-.03.024c-.142.11-.312.244-.465.337l-.004.002c-.109.065-.609.367-1.176.092-.565-.274-.637-.85-.653-.976v-.004c-.022-.176-.022-.392-.022-.568v-.582z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "checkmark-circle-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8.614.5a8.115 8.115 0 1 1 0 16.23 8.115 8.115 0 0 1 0-16.23Zm3.017 5.535a.21.21 0 0 0-.283-.082C10.167 6.6 9.152 7.876 8.44 8.966c-.258.396-.48.771-.657 1.09l-.317.569-.468-.454a6 6 0 0 0-.23-.211l-.22-.182a7 7 0 0 0-.467-.337l-.2-.124a.208.208 0 0 0-.203.364l.009.006.008.004.15.093.009.006c.11.073.265.18.436.316.345.272.748.653 1.013 1.095a.209.209 0 0 0 .368-.02l.004-.008.07-.146.001-.004a18 18 0 0 1 1.043-1.83c.705-1.079 1.673-2.28 2.759-2.875a.21.21 0 0 0 .083-.283Z"
              fill={iconFillColor}
              stroke="#fff"
            />
          </svg>
        </div>
      );

    case "cancel-circle-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".34"
              d="M8.5.885a7.615 7.615 0 1 1 0 15.23 7.615 7.615 0 0 1 0-15.23m-1.678 4.94a.708.708 0 0 0-.996.997l.049.054L7.499 8.5l-1.624 1.624a.708.708 0 0 0 1.002 1.002L8.5 9.502l1.624 1.624.054.048a.708.708 0 0 0 .997-.996l-.05-.054L9.502 8.5l1.625-1.624.049-.054a.708.708 0 0 0-.997-.996l-.054.048L8.5 7.498 6.876 5.874z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "chevron-right":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.5 5s5 3.682 5 5-5 5-5 5"
              stroke={iconStrokeColor}
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "chevron-left":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.5 15s-5-3.682-5-5 5-5 5-5"
              stroke={iconStrokeColor}
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "idea-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 25 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="m15.066 20.724.116-.603H9.825l.115.603c.126.659.19.988.33 1.249.22.402.574.706.995.85.272.094.594.094 1.238.094s.966 0 1.238-.094c.421-.144.776-.448.995-.85.141-.26.204-.59.33-1.25M12.502 5.73c-3.74 0-6.77 3.127-6.77 6.984 0 1.68 1.04 3.953 2.603 6.082l.929-.927h6.71l.695.927c1.562-2.13 2.604-4.367 2.604-6.082 0-3.857-3.031-6.985-6.77-6.985"
              fill={iconFillColor}
            />
            <path
              d="M15.124 20.11c1.053-.34 1.475-1.304 1.594-2.273.035-.29-.203-.53-.495-.53h-7.39a.503.503 0 0 0-.508.556c.116.967.41 1.674 1.525 2.247m5.274 0H9.85m5.274 0c-.126 2.026-.711 2.828-2.614 2.806-2.036.037-2.504-.954-2.66-2.806"
              stroke={iconStrokeColor}
              strokeWidth="1.563"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.345 15.625a7.15 7.15 0 0 1-.614-2.91c0-3.858 3.032-6.986 6.771-6.986 3.74 0 6.77 3.128 6.77 6.985 0 1.04-.219 2.025-.613 2.911"
              stroke={iconStrokeColor}
              strokeWidth="1.563"
              strokeLinecap="round"
            />
            <path
              d="M12.502 2.083v1.042M22.919 12.5h-1.042m-18.75 0H2.085m17.782-7.365-.736.737m-13.257 0-.737-.737"
              stroke={iconStrokeColor}
              strokeWidth="1.563"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "swimmer":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 69 69"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M4.393 15.437c0-3.79 3.36-6.7 7.112-6.159l12.866 1.858c1.924.276 3.441.494 4.743 1.238.54.308 1.04.68 1.492 1.106 1.09 1.03 1.74 2.418 2.563 4.18l12.347 26.352a2.137 2.137 0 0 1-1.936 3.045c-3.564 0-5.953-.971-8.243-2.338a58 58 0 0 1-2.373-1.517c-1.381-.915-2.804-1.857-4.846-2.89-2.212-1.118-4.973-1.627-7.53-1.768-2.57-.141-4.677.102-5.48.305a2.138 2.138 0 0 1-1.758-3.818l7.997-5.656c.527-.373.79-.56.875-.843s-.035-.583-.273-1.183l-.918-2.315c-.522-1.316-1.71-1.765-2.238-1.825l-9.264-1.644a6.22 6.22 0 0 1-5.136-6.128m39.9 12.389c0-5.902 4.785-10.687 10.688-10.687 5.902 0 10.687 4.785 10.687 10.687 0 5.903-4.785 10.688-10.688 10.688-5.902 0-10.687-4.785-10.687-10.688"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.781 48.407c-1.06.515-1.971 1.435-2.518 3.264a2.85 2.85 0 0 1-5.461-1.633c.957-3.204 2.854-5.48 5.49-6.76 2.52-1.223 5.423-1.393 8.24-1.071 5.603.638 12.004 3.36 17.374 6.11 5.276 2.702 10.205 4.703 14.35 5.083 2.026.186 3.736-.03 5.168-.642 1.402-.598 2.713-1.65 3.858-3.44a2.85 2.85 0 1 1 4.801 3.073c-1.705 2.665-3.874 4.522-6.421 5.61-2.518 1.075-5.226 1.323-7.927 1.075-5.308-.486-11.068-2.94-16.426-5.685-5.265-2.695-10.898-5.005-15.422-5.521-2.245-.256-3.93-.034-5.106.537"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "workout-run":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M38.647 13.125a6.563 6.563 0 1 1 13.125 0 6.563 6.563 0 0 1-13.125 0"
              fill={iconFillColor}
            />
            <path
              d="M50.388 31.847c-2.127.228-4.05-.17-5.708-.886L37.295 42.19l2.73 2.688a17.2 17.2 0 0 1 4.616 8.032l1.937 7.63a2.917 2.917 0 1 1-5.654 1.435l-1.937-7.63a11.4 11.4 0 0 0-3.055-5.311l-4.32-4.255c-1.372-1.08-2.56-2.017-3.465-2.884-.968-.927-1.82-1.965-2.32-3.321a8.8 8.8 0 0 1-.535-3.232c.034-1.444.507-2.702 1.124-3.892.58-1.118 1.9-3.155 2.855-4.63-1.746.368-3.135.898-4.27 1.544-2.122 1.209-3.623 2.978-4.899 5.492a2.916 2.916 0 1 1-5.201-2.64c1.64-3.231 3.84-6 7.214-7.92 3.325-1.895 7.51-2.807 12.852-2.87.657-.008 1.708-.01 2.658-.01.661 0 1.313 0 1.87.043.616.048 1.335.16 2.073.506.803.375 1.406.95 1.844 1.412s.94 1.06 1.495 1.724c.294.35.533.584.594.63 1.26.944 2.701 1.483 4.266 1.316 1.56-.168 3.744-1.09 6.387-4.065a2.917 2.917 0 1 1 4.36 3.874c-3.298 3.713-6.721 5.626-10.126 5.99"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M27.607 44.085a2.917 2.917 0 0 1 1.226 3.939c-2.976 5.664-9.593 8.49-15.863 6.998l-1.978-.47a2.917 2.917 0 1 1 1.35-5.676l1.978.471c3.814.907 7.677-.854 9.349-4.036a2.917 2.917 0 0 1 3.938-1.226"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "workout-kicking":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.115 16.041a6.562 6.562 0 1 1 13.125 0 6.562 6.562 0 0 1-13.125 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M36.862 10.501a2.917 2.917 0 1 0-4.667-3.5L16.211 28.31a3 3 0 0 0-.162.24c-.797 1.318-1.898 4.344-1.333 7.871.174 1.043.373 2.234.626 3.08.288.963.771 2.023 1.778 2.872.822.693 1.86.926 2.372 1.03.664.132 1.402.208 2.1.255 1.383.093 2.942.093 4.102.093h.044a2.917 2.917 0 0 0 0-5.833c-1.207 0-2.585-.002-3.755-.08q-.657-.045-1.08-.11c-.124-.448-.237-1.097-.429-2.239-.287-1.81.275-3.353.517-3.83l1.723-2.297c.499.419 1.106.857 1.729 1.306l10.099 7.283v23.3a2.917 2.917 0 0 0 5.833 0V37.07l3.418-7.775 16.368-18.62a2.917 2.917 0 0 0-4.38-3.851L40.926 23.721 33.8 18.178c-.603-.47-1.192-.928-1.731-1.287z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "workout-gymnastic":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.115 27.709a6.562 6.562 0 1 1 13.125 0 6.562 6.562 0 0 1-13.125 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M25.473 5.864a2.917 2.917 0 0 1 3.3 2.475l2.057 14.404 17.001 7.065a8.75 8.75 0 0 1 4.987 5.445l7.932 25.12a2.917 2.917 0 0 1-5.563 1.756l-7.221-22.868-3.163 3.184-7.437 19.83a2.916 2.916 0 1 1-5.462-2.048l6.654-17.743-10.964-4.379-4.933 9.867a2.917 2.917 0 0 1-5.218-2.609l6.127-12.257c1.22-2.46 1.64-3.486 1.804-4.495.129-.793.112-1.688-.107-3.46L22.998 9.164a2.917 2.917 0 0 1 2.475-3.3"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "workout-battle-ropes":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.313 12.76a6.562 6.562 0 1 1 13.124 0 6.562 6.562 0 0 1-13.125 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M34.5 18.397a2.917 2.917 0 0 1 2.397 5.318l-4.938 2.231c-.655.374-1.459.834-2.387 1.03-.922.196-1.844.106-2.605.031l-2.143-.203-6.206 16.192c.78.624 1.777 1.435 2.336 2.585.58 1.191.572 2.502.567 3.476L21.52 60.89a2.917 2.917 0 0 1-5.833 0l-.018-12.75-6.272-5.107c-.674-.545-1.351-1.094-1.874-1.623-.594-.601-1.207-1.386-1.508-2.471-.304-1.094-.178-2.084.034-2.91.183-.716.493-1.52.794-2.303l3.05-7.927c.337-.878.679-1.767 1.063-2.486.444-.832 1.075-1.699 2.122-2.321 1.033-.614 2.09-.762 3.02-.78.828-.014 1.799.078 2.792.172l9.519.855z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M48.104 20.838a2.55 2.55 0 0 0-3.014-.502 2.917 2.917 0 1 1-2.677-5.182c3.309-1.71 7.375-1.032 9.935 1.682.302.32.59.7.912 1.123l.074.097 2.995 3.932a2.52 2.52 0 0 0 2.006.98 2.917 2.917 0 0 1 0 5.834 8.35 8.35 0 0 1-6.647-3.28l-2.995-3.931c-.44-.58-.528-.688-.59-.753m-23.518 6.586-2.398 6.255c.347.424.717.864 1.099 1.286 1.388 1.53 3.39 3.337 6.232 3.75a2.917 2.917 0 1 0 .838-5.773c-.773-.112-1.608-.637-2.75-1.896a38 38 0 0 1-1.46-1.751l-.24-.298a36 36 0 0 0-1.321-1.573m14.638 6.007a2.917 2.917 0 0 0-1.17 5.715 16.8 16.8 0 0 1 9.223 5.341l1.978 2.237a16 16 0 0 0 11.994 5.414 2.917 2.917 0 0 0 0-5.834c-2.91 0-5.685-1.25-7.624-3.444l-1.979-2.237a22.65 22.65 0 0 0-12.422-7.192"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "workout-warm-up":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M31.354 12.76a6.563 6.563 0 1 1 13.125 0 6.563 6.563 0 0 1-13.125 0"
              fill={iconFillColor}
            />
            <path
              d="M55.762 22.67a2.917 2.917 0 0 1-.69 5.793l-12.22-1.458-3.303 10.929c2.596-.416 5.788-.927 7.616-.967 1.962-.044 3.898.259 5.611 1.555 1.707 1.29 2.535 3.07 3.05 4.971.48 1.781.779 4.053 1.127 6.7l1.355 10.313a2.916 2.916 0 1 1-5.783.76l-1.33-10.12c-.381-2.894-.635-4.773-1.001-6.132-.347-1.28-.683-1.648-.937-1.84-.247-.187-.672-.404-1.963-.376-1.38.03-3.218.319-6.064.774L34.187 44.7c-1.846.296-3.547.569-4.91.582-1.471.013-3.306-.257-4.665-1.813-1.347-1.544-1.385-3.393-1.195-4.848.177-1.363.648-3.034 1.163-4.862l2.042-7.248c.29-1.031.576-2.045.92-2.864.389-.926.982-1.934 2.076-2.674 1.099-.742 2.258-.912 3.266-.92.884-.007 1.923.118 2.97.243z"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M30.471 46.611a2.916 2.916 0 0 1 1.304 3.913l-1.612 3.225a11.67 11.67 0 0 1-5.217 5.217l-9.058 4.53a2.917 2.917 0 1 1-2.61-5.218l9.059-4.529a5.83 5.83 0 0 0 2.609-2.609l1.612-3.224a2.917 2.917 0 0 1 3.913-1.305"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "workout-stretching":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M30.217 6.438a2.917 2.917 0 0 1 .536 4.09c-2.683 3.493-1.95 8.236 2.163 11.012l13.874 9.364c1.361.919 2.608 1.76 3.506 2.55.927.815 2.045 2.044 2.187 3.853.035.438.016.878-.055 1.31-.291 1.778-1.491 2.916-2.475 3.663-.958.727-2.268 1.485-3.706 2.316l-2.902 1.68a2.917 2.917 0 1 1-2.922-5.05l2.753-1.592c1.54-.892 2.501-1.453 3.134-1.915-.588-.492-1.489-1.105-2.93-2.078l-3.669-2.477a43 43 0 0 0-3.234 5.694c-1.407 2.97-1.576 3.527-1.53 4.126.013.185.081.518.495 1.268.435.787 1.093 1.765 2.12 3.283q.798 1.182 1.582 2.354c2.351 3.511 4.614 6.89 6.82 9.465a2.917 2.917 0 1 1-4.428 3.796c-2.456-2.865-4.965-6.615-7.32-10.133-.937-1.386-3.303-4.9-3.88-5.946a12 12 0 0 1-.71-1.5l-4.174-1.136c-1.422 6.316-2.119 12.63-2.119 16.817a2.917 2.917 0 1 1-5.833 0c0-5.408 1.014-13.608 3.039-21.285 1.5-5.69 3.658-11.508 6.649-15.658-4.562-4.737-5.284-11.838-1.06-17.335a2.917 2.917 0 0 1 4.09-.536"
              fill={iconFillColor}
            />
            <path
              d="M35.729 16.041a6.563 6.563 0 1 1 13.125 0 6.563 6.563 0 0 1-13.126 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "workout-sport":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M35.729 12.76a6.563 6.563 0 1 1 13.125 0 6.563 6.563 0 0 1-13.126 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M44.82 22.926c-.722-.54-1.528-.915-2.436-1.338l-5.235-2.443c-1.232-.576-2.33-1.088-3.294-1.434-1.048-.376-2.132-.63-3.35-.566-1.215.064-2.267.432-3.27.915-.925.446-1.968 1.071-3.14 1.774l-2.987 1.793c-.996.597-1.875 1.124-2.624 1.858-.743.729-1.296 1.601-1.931 2.604l-4.432 6.983a2.917 2.917 0 1 0 4.925 3.126l4.305-6.784c.832-1.31 1.016-1.567 1.217-1.764.195-.19.439-.358 1.74-1.14l2.689-1.613a76 76 0 0 1 2.06-1.21l-8.292 15.398a2.92 2.92 0 0 0 .194 3.078l4.22 5.908a2.917 2.917 0 0 1-.452 3.89l-7.69 6.729a2.917 2.917 0 0 0 3.841 4.39l7.69-6.729a8.75 8.75 0 0 0 1.358-11.67L29 43.385h8.916c.918 0 1.783.432 2.334 1.166l7 9.334a2.917 2.917 0 1 0 4.666-3.5l-7-9.334a8.75 8.75 0 0 0-5.828-3.42l4.554-6.507c.642 1.076 1.286 2.016 2.133 2.756a8.7 8.7 0 0 0 2.724 1.618c1.435.527 2.988.525 4.717.522h2.2a2.917 2.917 0 1 0 0-5.834h-1.834c-2.315 0-2.74-.042-3.074-.164a2.9 2.9 0 0 1-.893-.533c-.303-.265-.683-.853-1.868-2.927-.511-.897-.955-1.674-1.542-2.35a9 9 0 0 0-1.385-1.286"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "coffee-bean":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.844 24.52c-.723-4.337-.083-8.669 2.281-12.072.26-.373.82-.24.923.202.462 2.253 2.162 5.714 4.883 8.916 1.919 2.257 4.43 4.488 7.533 6.124 1.019.536 1.528.805 1.617 1.198.088.394-.248.844-.922 1.745-2.021 2.704-3.605 5.613-4.69 8.593-.462 1.268-.693 1.902-1.157 2.008-.465.105-.92-.338-1.828-1.224q-.315-.308-.558-.55c-4.429-4.43-7.223-9.785-8.082-14.94m32.404-6.057c1.252-.455 1.878-.682 1.984-1.146s-.327-.912-1.196-1.807q-.313-.323-.576-.585c-4.43-4.428-9.784-7.222-14.938-8.081-3.4-.567-6.798-.296-9.748.988-.521.226-.782.34-.925.611-.143.272-.087.57.027 1.165a53 53 0 0 0 .454 2.149c.264 1.322 1.526 4.144 3.934 6.977 2.188 2.574 5.175 4.98 8.913 6.233.418.14.627.21.853.166s.41-.201.781-.517c3.206-2.732 6.767-4.82 10.437-6.153"
              opacity=".4"
              fill={iconFillColor}
            />
            <path
              d="M57.253 24.728c.445-.105.574-.668.199-.93-3.489-2.442-7.941-3.107-12.404-2.363-5.284.88-10.777 3.746-15.322 8.29-4.545 4.546-7.41 10.039-8.291 15.323-.592 3.548-.293 7.09 1.082 10.145.244.543.366.814.649.953s.596.064 1.224-.086l1.877-.449c.466-.153.94-.297 1.421-.444 2.037-.62 4.205-1.28 6.41-2.851 2.641-1.884 5.412-5.19 7.187-11.701 2.91-10.673 11.704-15.02 15.968-15.887"
              fill={iconFillColor}
            />
            <path
              d="M62.07 29.4c-.244-.54-.365-.811-.647-.95-.281-.14-.595-.067-1.221.08l-1.985.465-.07.015c-3.097.62-10.273 4.067-12.642 12.756-2.003 7.341-5.293 11.563-8.869 14.112-2.852 2.033-5.851 2.934-7.907 3.551-.436.131-.83.25-1.171.363q-.09.03-.184.053c-.463.11-.595.696-.204.968 3.482 2.418 7.918 3.076 12.363 2.335 5.285-.88 10.777-3.746 15.322-8.292 4.545-4.544 7.411-10.037 8.292-15.322.59-3.543.292-7.08-1.078-10.133"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "coffee-cup":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M8.932 23.228c1.213-.197 2.649-.26 4.293-.26H44.38c1.644 0 3.08.063 4.293.26 1.207.197 2.372.556 3.34 1.277 2.096 1.564 2.352 4.09 2.306 6.527-.216 11.28-1.658 22.964-12.36 31.192-1.6 1.23-3.152 2.021-4.909 2.481-1.712.449-3.521.555-5.566.555H26.12c-2.045 0-3.854-.106-5.566-.555-1.757-.46-3.309-1.25-4.91-2.48-10.7-8.231-12.142-19.913-12.357-31.194-.046-2.438.21-4.963 2.306-6.527.967-.721 2.132-1.08 3.34-1.277"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M52.104 47.677c-.732 2.297-1.703 4.524-2.993 6.644q.306.01.617-.043c6.338-1.119 10.639-3.8 13.34-7.39 2.658-3.534 3.524-7.628 3.644-11.181.075-2.221-.303-4.778-2.713-6.311-1.02-.65-2.18-.95-3.285-1.112-1.117-.163-2.396-.212-3.792-.212h-2.8c.186.954.218 1.963.199 2.959a122 122 0 0 1-.087 2.875h2.688c1.305 0 2.251.048 2.949.15.544.08.815.175.931.228.044.155.104.514.08 1.226-.095 2.815-.772 5.606-2.476 7.872-1.255 1.667-3.204 3.236-6.302 4.295"
              fill={iconFillColor}
            />
            <path
              d="M35.101 6.122a2.916 2.916 0 0 1-.944 4.015c-.18.111-.82.697-1.429 1.923a9.8 9.8 0 0 0-1.004 4.347 2.917 2.917 0 1 1-5.833 0c0-2.678.678-5.06 1.614-6.943.898-1.808 2.166-3.41 3.58-4.286a2.917 2.917 0 0 1 4.016.944m7.851 4.375a2.92 2.92 0 0 1-.526 3.701 4 4 0 0 0-.2.53c-.198.635-.299 1.308-.299 1.68a2.917 2.917 0 1 1-5.833 0c0-1.087.231-2.355.565-3.42.17-.545.395-1.13.689-1.667.248-.455.738-1.241 1.589-1.768a2.917 2.917 0 0 1 4.015.944m-19.187-.447a2.917 2.917 0 0 1-.093 4.06l-.026.03a2.4 2.4 0 0 0-.24.37c-.196.363-.438.985-.438 1.897a2.917 2.917 0 1 1-5.833 0c0-2.005.545-3.57 1.137-4.667.293-.542.887-1.399 1.371-1.848a2.917 2.917 0 0 1 4.122.158"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "microphone":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M18.229 20.417c0-9.262 7.508-16.77 16.77-16.77s16.771 7.508 16.771 16.77v11.667c0 9.262-7.509 16.77-16.77 16.77-9.263 0-16.771-7.508-16.771-16.77z"
              fill={iconFillColor}
            />
            <path
              d="M51.772 29.897v2.187q-.001 1.112-.142 2.188H40.834a2.188 2.188 0 0 1 0-4.375zm-.142-11.668q.14 1.075.142 2.187v2.188H40.834a2.188 2.188 0 0 1 0-4.375z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.314 29.897c1.566 0 2.836 1.255 2.836 2.804 0 10.842 8.887 19.631 19.85 19.631 10.962 0 19.849-8.789 19.849-19.631 0-1.549 1.27-2.805 2.836-2.805s2.835 1.256 2.835 2.805c0 12.992-9.925 23.691-22.685 25.086v2.959h5.671c1.566 0 2.836 1.255 2.836 2.804 0 1.55-1.27 2.805-2.836 2.805H26.492c-1.566 0-2.835-1.256-2.835-2.805s1.27-2.804 2.835-2.804h5.672v-2.959C19.404 56.392 9.479 45.693 9.479 32.701c0-1.549 1.27-2.805 2.835-2.805"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "users":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M21.593 42.116c-8.625 2.092-15.03 9.865-15.03 19.133 0 1.208.979 2.188 2.187 2.188h35c1.208 0 2.188-.98 2.188-2.188 0-9.269-6.406-17.041-15.031-19.133 4.538-1.841 7.739-6.293 7.739-11.492 0-6.846-5.55-12.395-12.396-12.395s-12.396 5.55-12.396 12.395c0 5.2 3.2 9.651 7.74 11.492"
              fill={iconFillColor}
            />
            <path
              d="M32.043 14.88c6.409 2.358 10.98 8.518 10.98 15.745 0 3.954-1.368 7.586-3.654 10.45a24.15 24.15 0 0 1 9.007 10.696h12.876c1.209 0 2.188-.98 2.188-2.188 0-9.268-6.405-17.041-15.031-19.133 4.538-1.841 7.74-6.293 7.74-11.492 0-6.846-5.55-12.395-12.397-12.395-5.417 0-10.023 3.475-11.709 8.318"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "bone":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M40.31 6.59c3.924-3.924 10.286-3.924 14.21 0a10 10 0 0 1 2.883 6.009 10 10 0 0 1 6.01 2.883c3.923 3.923 3.923 10.285 0 14.209-3.165 3.163-7.909 3.773-11.683 1.841-.286-.138-.921-.353-1.17-.105L31.427 50.56c-.276.277-.045.895.105 1.17 1.932 3.774 1.322 8.518-1.841 11.682-3.924 3.924-10.286 3.924-14.21 0a10 10 0 0 1-2.882-6.01 10 10 0 0 1-6.01-2.882c-3.923-3.924-3.923-10.286 0-14.21 3.164-3.163 7.908-3.773 11.682-1.841.29.135.931.344 1.17.105l19.133-19.133c.249-.248.034-.883-.105-1.17-1.932-3.774-1.322-8.518 1.842-11.682"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "boxing-glove":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M48.626 59.183c.233-1.735.233-3.92.233-6.54 0-1.408 0-2.112-.375-2.373l-.03-.02c-.387-.245-1.1.054-2.527.654-3.289 1.38-6.722 1.609-8.758 1.6l-4.093-.002c-3.42 0-6.488 0-8.994-.3-1.288-.155-2.602-.406-3.89-.848-.656-.225-.984-.338-1.179-.317a.81.81 0 0 0-.695.497c-.084.177-.084.487-.084 1.108q0 .935.003 1.797c.005.798.007 1.197.263 1.452s.66.255 1.468.255h6.287a2.187 2.187 0 1 1 0 4.375h-5.31c-1.07 0-1.607 0-1.86.434-.253.436-.025.837.432 1.64.283.498.633.966 1.067 1.4 1.328 1.328 2.981 1.87 4.812 2.116 1.735.234 3.92.234 6.541.233h3.22c2.62 0 4.806 0 6.54-.233 1.831-.246 3.485-.788 4.813-2.116 1.329-1.328 1.87-2.981 2.116-4.812"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M43.877 6.017a14.7 14.7 0 0 0-5.175-1.926c-3.688-.626-8.145-.564-11.775.017-8.154 1.304-14.318 7.98-14.523 16.054-.101 3.998.387 8.069 1.056 12.043l.023.14c.579 3.443 1.047 6.224 1.69 8.393.668 2.25 1.598 4.112 3.274 5.53 1.684 1.424 3.704 2.029 6.07 2.313 2.288.274 5.174.274 8.756.274l3.683.001c2.747.01 6.22.022 9.246-2.13 1.427-1.013 2.49-2.435 4.037-4.502l3.067-3.91c.989-1.288 1.99-2.715 2.744-4.288 1.697-3.547 2.019-7.965.914-11.584-.677-2.22-1.968-4.3-3.917-5.598-.742-.494-1.114-.741-1.554-.545s-.516.72-.669 1.765c-.107.733-.23 1.453-.363 2.15-.512 2.694-.743 5.268-2.716 9.828a2.187 2.187 0 1 1-4.09-1.551c1.13-2.977 2.035-6.606 2.509-9.094.476-2.5.78-5.137.68-7.527a18 18 0 0 0-.13-1.546c-.114-.892-.172-1.338-.896-2.452-.723-1.114-1.13-1.36-1.94-1.855"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "calender":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M23.625 3.646a2.847 2.847 0 0 1 2.844 2.85v2.875c1.685-.024 3.51-.024 5.48-.024h6.103c1.97 0 3.794 0 5.48.024V6.497a2.847 2.847 0 0 1 2.843-2.85 2.847 2.847 0 0 1 2.844 2.85v3.127q.771.07 1.485.166c3.413.46 6.287 1.444 8.569 3.732 2.282 2.287 3.264 5.167 3.723 8.588.245 1.828.354 3.93.403 6.328H6.602c.048-2.397.157-4.5.402-6.328.46-3.42 1.44-6.3 3.723-8.588s5.156-3.272 8.569-3.732q.714-.096 1.485-.166V6.497a2.847 2.847 0 0 1 2.844-2.85"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M63.437 34.792v6.117c0 5.198 0 9.387-.441 12.682-.46 3.421-1.44 6.301-3.723 8.589-2.282 2.287-5.156 3.271-8.569 3.731-3.287.443-7.467.443-12.652.443h-6.104c-5.185 0-9.365 0-12.652-.443-3.413-.46-6.287-1.444-8.569-3.731s-3.264-5.168-3.723-8.589c-.442-3.295-.442-7.484-.441-12.681v-6.118c0-2.315 0-4.43.038-6.355h5.69c-.04 1.884-.041 4.048-.041 6.563v5.7c0 5.456.006 9.26.391 12.132.374 2.788 1.058 4.265 2.108 5.317s2.522 1.737 5.305 2.112c2.864.386 6.66.392 12.102.392h5.688c5.442 0 9.238-.006 12.102-.392 2.782-.375 4.256-1.06 5.305-2.112 1.05-1.052 1.734-2.529 2.108-5.317.385-2.871.39-6.676.39-12.131V35c0-2.515 0-4.679-.04-6.562h5.69c.039 1.924.039 4.039.038 6.354"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M20.416 38.714a2.917 2.917 0 0 1 2.917-2.917h.026a2.917 2.917 0 0 1 0 5.833h-.026a2.917 2.917 0 0 1-2.917-2.916m11.654 0a2.917 2.917 0 0 1 2.916-2.917h.026a2.917 2.917 0 0 1 0 5.833h-.026a2.917 2.917 0 0 1-2.916-2.916m11.653 0a2.917 2.917 0 0 1 2.917-2.917h.026a2.917 2.917 0 0 1 0 5.833h-.026a2.917 2.917 0 0 1-2.917-2.916M20.416 50.38a2.917 2.917 0 0 1 2.917-2.916h.026a2.917 2.917 0 0 1 0 5.833h-.026a2.917 2.917 0 0 1-2.917-2.917m11.654 0a2.917 2.917 0 0 1 2.916-2.916h.026a2.917 2.917 0 0 1 0 5.833h-.026a2.917 2.917 0 0 1-2.916-2.917"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "child":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M29.897 40.834c0-1.208.979-2.187 2.187-2.187h5.833c1.208 0 2.188.979 2.188 2.187a5.104 5.104 0 0 1-10.208 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M21.977 49.401c.4-.353.914-.548 1.447-.548L35 52.5l11.575-3.646c.533 0 1.048.195 1.448.548a19.65 19.65 0 0 1 6.664 14.765 2.19 2.19 0 0 1-2.187 2.188h-35a2.19 2.19 0 0 1-2.187-2.188c0-5.88 2.58-11.16 6.664-14.765"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M26.25 26.25a2.917 2.917 0 0 1 2.917 2.917v.029a2.917 2.917 0 1 1-5.833 0v-.03a2.917 2.917 0 0 1 2.917-2.916m17.499 0a2.917 2.917 0 0 1 2.917 2.917v.029a2.917 2.917 0 1 1-5.833 0v-.03a2.917 2.917 0 0 1 2.917-2.916"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M35 3.646c-11.294 0-20.871 7.336-24.234 17.5h-.557a6.562 6.562 0 0 0-.219 13.122c2.364 11.651 12.662 20.42 25.01 20.42 12.429 0 22.78-8.881 25.056-20.645a6.566 6.566 0 0 0-.8-12.832C55.913 11.013 46.32 3.646 35.001 3.646M8.022 27.71c0-1.208.98-2.188 2.188-2.188h7.292c7.619 0 14.227-4.327 17.5-10.659 3.273 6.332 9.88 10.66 17.5 10.66h5.833a2.187 2.187 0 1 1 0 4.374h-.18a2.187 2.187 0 0 0-2.171 1.917c-1.3 10.429-10.2 18.5-20.982 18.5s-19.682-8.071-20.982-18.5a2.187 2.187 0 0 0-2.171-1.917H10.21a2.19 2.19 0 0 1-2.188-2.187"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "diamond":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M26.93 6.563h16.142c2.216-.001 3.698-.001 5.122.346q.968.236 1.88.628c1.348.579 2.498 1.465 4.19 2.768l.206.159.093.072c3.052 2.349 5.47 4.21 7.248 5.879 1.816 1.705 3.156 3.379 3.858 5.422a12.5 12.5 0 0 1 .636 5.206c-.194 2.151-1.105 4.072-2.472 6.113-1.334 1.992-3.246 4.302-5.652 7.207L46.346 54.656c-2.148 2.594-3.914 4.727-5.535 6.188-1.702 1.535-3.526 2.593-5.81 2.593-2.285 0-4.109-1.058-5.81-2.593-1.621-1.461-3.387-3.594-5.535-6.188L11.82 40.363c-2.405-2.905-4.318-5.215-5.652-7.207-1.367-2.041-2.278-3.962-2.471-6.113-.159-1.76.058-3.529.635-5.206.703-2.043 2.042-3.717 3.859-5.422 1.777-1.669 4.195-3.53 7.247-5.88l.093-.071.206-.159c1.692-1.303 2.843-2.19 4.19-2.768q.912-.39 1.88-.628c1.424-.347 2.907-.347 5.122-.346"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M26.979 24.791c0-1.208.979-2.187 2.187-2.187h11.667a2.188 2.188 0 0 1 0 4.375H29.166a2.19 2.19 0 0 1-2.187-2.188"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "dumbell":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M13.447 48.98a2.917 2.917 0 0 1 0 4.124l-2.524 2.525a2.439 2.439 0 1 0 3.448 3.448l2.525-2.524a2.916 2.916 0 1 1 4.125 4.125l-2.525 2.524A8.272 8.272 0 1 1 6.798 51.504l2.524-2.525a2.917 2.917 0 0 1 4.125 0m45.63-38.056a2.44 2.44 0 0 0-3.448 0l-2.525 2.524a2.917 2.917 0 1 1-4.125-4.125l2.525-2.524a8.272 8.272 0 0 1 11.698 11.698l-2.524 2.525a2.917 2.917 0 0 1-4.125-4.125l2.524-2.525a2.44 2.44 0 0 0 0-3.448"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M24.868 34.543c.428-.336.859-.64 1.182-.791 2.611-1.223 3.87-1.967 4.8-2.897s1.673-2.188 2.896-4.8c.15-.322.455-.753.791-1.18.514-.654.77-.981 1.163-1.005s.703.287 1.322.906l8.203 8.204c.62.619.93.929.906 1.322-.023.392-.35.649-1.004 1.162-.428.336-.858.64-1.181.792-2.612 1.222-3.87 1.966-4.8 2.896s-1.674 2.188-2.896 4.8c-.151.323-.456.754-.792 1.181-.513.654-.77.98-1.163 1.004-.392.023-.702-.286-1.321-.906l-8.204-8.203c-.62-.62-.929-.93-.905-1.322.023-.393.35-.65 1.003-1.163"
              fill={iconFillColor}
            />
            <path
              d="M57.859 34.423c-.944.72-2.046 1.305-3.427 1.305-1.38 0-2.483-.585-3.426-1.305-.867-.661-1.813-1.607-2.873-2.667l-9.889-9.89c-1.06-1.06-2.006-2.005-2.667-2.872-.72-.943-1.305-2.046-1.305-3.426s.585-2.483 1.305-3.427c.661-.867 1.8-2.005 2.86-3.065s2.005-2.006 2.872-2.667c.944-.72 2.046-1.305 3.427-1.305 1.38 0 2.483.585 3.426 1.305.867.661 1.813 1.607 2.872 2.667l9.89 9.89c1.06 1.06 2.006 2.005 2.667 2.872.72.943 1.306 2.046 1.306 3.426s-.586 2.483-1.306 3.427c-.661.867-1.607 1.812-2.667 2.872s-2.198 2.199-3.065 2.86M28.69 63.591c-.943.72-2.045 1.306-3.426 1.306-1.38 0-2.483-.586-3.426-1.306-.867-.661-1.812-1.607-2.872-2.667l-9.89-9.89c-1.06-1.06-2.006-2.005-2.667-2.872-.72-.943-1.305-2.046-1.305-3.426s.585-2.483 1.305-3.427c.661-.867 1.8-2.005 2.86-3.065s2.005-2.006 2.872-2.667c.944-.72 2.046-1.305 3.427-1.305 1.38 0 2.483.585 3.426 1.305.867.661 1.813 1.607 2.872 2.667l9.89 9.89c1.06 1.06 2.006 2.005 2.667 2.872.72.943 1.305 2.046 1.305 3.426s-.585 2.483-1.305 3.427c-.661.867-1.607 1.812-2.667 2.872s-2.198 2.199-3.065 2.86"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "heart":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M56.64 45.676c5.164-5.939 9.715-13.146 9.715-20.317 0-9.457-7.005-17.338-16.771-17.338-4.643 0-9.14 1.496-14.583 6.46-5.443-4.964-9.94-6.46-14.584-6.46-9.766 0-16.77 7.881-16.77 17.338 0 7.171 4.55 14.378 9.715 20.317 5.246 6.031 11.515 11.19 15.694 14.316l.678.467a9.88 9.88 0 0 0 11.211-.467l1.66-1.265c4.072-3.164 9.444-7.774 14.034-13.05"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "games-console":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M35.132 3.646h-.264c-5.356 0-9.555 0-12.887.361-3.4.369-6.154 1.134-8.505 2.842a16.8 16.8 0 0 0-3.71 3.71c-1.71 2.353-2.474 5.107-2.843 8.506-.36 3.332-.36 7.53-.36 12.887v6.097c0 5.357 0 9.556.36 12.887.369 3.4 1.134 6.154 2.842 8.506a16.8 16.8 0 0 0 3.71 3.71c2.353 1.709 5.107 2.474 8.506 2.842 3.332.36 7.53.36 12.887.36h.264c5.357 0 9.555 0 12.887-.36 3.4-.368 6.153-1.133 8.505-2.842a16.8 16.8 0 0 0 3.71-3.71c1.71-2.352 2.474-5.106 2.843-8.506.36-3.331.36-7.53.36-12.887v-6.097c0-5.357 0-9.556-.36-12.887-.369-3.4-1.134-6.154-2.843-8.505a16.8 16.8 0 0 0-3.71-3.71c-2.352-1.71-5.106-2.474-8.505-2.843-3.332-.36-7.53-.36-12.887-.36"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M51.772 46.666a2.188 2.188 0 0 0-4.375 0v5.833a2.188 2.188 0 0 0 4.375 0zM26.25 41.563c1.207 0 2.187.979 2.187 2.187v3.646h3.646a2.188 2.188 0 0 1 0 4.375h-3.646v3.646a2.188 2.188 0 0 1-4.375 0V51.77h-3.646a2.188 2.188 0 0 1 0-4.375h3.646V43.75c0-1.208.98-2.187 2.187-2.187m16.114-26.25H27.635c-1.071 0-1.984 0-2.737.047-.79.05-1.562.158-2.32.448-1.726.66-3.099 1.927-3.814 3.521-.314.7-.431 1.412-.485 2.14-.052.696-.052 1.538-.052 2.528v.131c0 .99 0 1.832.052 2.527.054.729.171 1.442.485 2.141.715 1.594 2.088 2.86 3.815 3.521.757.29 1.53.398 2.319.448.753.047 1.666.047 2.737.047h14.726c1.072 0 1.985 0 2.738-.047.789-.05 1.561-.158 2.32-.448 1.726-.66 3.098-1.927 3.813-3.521.314-.7.432-1.412.486-2.14.051-.696.051-1.538.051-2.527v-.132c0-.99 0-1.832-.051-2.527-.054-.729-.172-1.442-.486-2.141-.715-1.594-2.087-2.86-3.814-3.521-.758-.29-1.53-.398-2.32-.448-.752-.047-1.665-.047-2.736-.047"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "golf-hole":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M39.368 49.346a2.916 2.916 0 0 1 3.315-2.454c4.054.604 7.684 1.622 10.388 3.01 2.444 1.254 5.262 3.419 5.262 6.76 0 2.278-1.35 4.013-2.798 5.188-1.472 1.194-3.424 2.14-5.579 2.879-4.337 1.488-10.14 2.356-16.414 2.356s-12.078-.868-16.415-2.356c-2.154-.74-4.107-1.685-5.579-2.88-1.448-1.174-2.798-2.91-2.798-5.186 0-2.953 2.229-5.033 4.31-6.316 2.24-1.382 5.245-2.45 8.621-3.165a2.917 2.917 0 0 1 1.209 5.707c-2.986.633-5.291 1.512-6.769 2.423-1.152.71-1.444 1.199-1.516 1.35.056.104.21.327.618.657.742.602 1.993 1.273 3.797 1.892 3.58 1.228 8.715 2.04 14.522 2.04s10.941-.812 14.521-2.04c1.804-.62 3.055-1.29 3.797-1.892.398-.322.555-.542.614-.65-.09-.167-.472-.76-2.066-1.577-1.94-.996-4.892-1.88-8.585-2.43a2.916 2.916 0 0 1-2.455-3.316"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M45.754 6.448c-2.652-1.293-4.933-2.406-6.81-3-1.968-.624-4.23-.924-6.342.39-2.116 1.315-2.843 3.478-3.147 5.519-.143.963-.215 2.071-.252 3.302l-.037 42.757a2.917 2.917 0 1 0 5.833 0V36.822l13.8-6.73c3.482-1.698 6.418-3.13 8.451-4.56 2.132-1.501 4-3.509 4-6.52s-1.868-5.017-4-6.518c-2.033-1.431-8.013-4.347-11.496-6.046"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "legal":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M30.575 4.287c.855.854.855 2.24 0 3.094l-.048.048c.67.528 1.476 1.172 2.37 1.903 2.506 2.05 5.73 4.811 8.512 7.594 2.782 2.782 5.543 6.005 7.594 8.512.73.893 1.375 1.7 1.903 2.37l.048-.049a2.187 2.187 0 1 1 3.093 3.094L39.603 45.297a2.188 2.188 0 0 1-3.094-3.093l.049-.049c-.67-.527-1.476-1.172-2.37-1.902-2.507-2.051-5.73-4.812-8.512-7.594s-5.543-6.006-7.594-8.513c-.73-.893-1.375-1.7-1.903-2.37l-.048.05a2.187 2.187 0 1 1-3.094-3.094L27.482 4.287a2.19 2.19 0 0 1 3.093 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M16.468 52.13c-2.756 3.235-7.685 3.432-10.69.427s-2.807-7.934.428-10.689l11.544-9.834c.614-.524.922-.785 1.275-.763s.628.324 1.178.926a92 92 0 0 0 2.895 3.04c.98.981 2.01 1.955 3.04 2.896.603.55.905.825.927 1.178s-.24.66-.763 1.275z"
              fill={iconFillColor}
            />
            <path
              d="M46.34 53.229c-2.08-.002-3.605-.002-4.992.442a8.8 8.8 0 0 0-3.077 1.715c-1.108.958-1.824 2.25-2.741 3.904l-.433.78a.88.88 0 0 1-.765.45h-2.25a2.917 2.917 0 0 0-.064 5.833h29.296a2.917 2.917 0 0 0-.065-5.833H59a.88.88 0 0 1-.764-.45l-.434-.78c-.917-1.655-1.633-2.946-2.741-3.904a8.8 8.8 0 0 0-3.077-1.715c-1.387-.444-2.913-.444-4.992-.442z"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M65.695 30.236a2.916 2.916 0 0 1-.41 4.104l-5.833 4.773a2.917 2.917 0 1 1-3.694-4.515l5.833-4.773a2.916 2.916 0 0 1 4.104.41m-10.65 14.768A2.917 2.917 0 0 1 59 43.84l5.834 3.182a2.917 2.917 0 0 1-2.794 5.121l-5.833-3.182a2.917 2.917 0 0 1-1.164-3.957"
              fill="#F01697"
            />
          </svg>
        </div>
      );

    case "medal":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M46.458 7.647a2.917 2.917 0 0 0-5.416-2.166l-2.917 7.291a2.917 2.917 0 0 0 5.416 2.167zM30.39 5.415a2.917 2.917 0 0 0-5.362 2.298l7.09 16.545a21.3 21.3 0 0 1 6.387.094zm16.813 22.523a21 21 0 0 0-5.185-2.683L51.316 5.33a2.917 2.917 0 1 1 5.286 2.467zm-24.405-.001-9.399-20.14a2.917 2.917 0 1 1 5.286-2.467l9.299 19.925a21 21 0 0 0-5.186 2.682"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M13.854 45.208c0-11.678 9.467-21.145 21.146-21.145s21.145 9.467 21.145 21.145c0 11.679-9.467 21.146-21.146 21.146s-21.146-9.467-21.146-21.146"
              fill={iconFillColor}
            />
            <path
              d="M28.438 45.209a6.563 6.563 0 1 1 13.125 0 6.563 6.563 0 0 1-13.126 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "moon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M30.672 5.958c.523.681.6 1.606.195 2.363a22.66 22.66 0 0 0-2.67 10.71c0 12.576 10.195 22.77 22.771 22.77 3.876 0 7.52-.966 10.71-2.67a2.187 2.187 0 0 1 3.16 2.43C61.702 54.935 49.701 64.894 35.37 64.894c-16.716 0-30.266-13.55-30.266-30.266 0-14.332 9.96-26.333 23.334-29.468a2.19 2.19 0 0 1 2.234.797"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "pine-tree":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M32.12 4.79c.857-.627 1.87-1.147 3.14-1.143 1.27.003 2.282.527 3.135 1.159.773.573 1.612 1.388 2.53 2.28l6.37 6.183c.942.914 1.732 1.681 2.304 2.32.542.603 1.173 1.39 1.411 2.356.538 2.187-.453 4.419-2.363 5.55-.44.26-.921.417-1.398.516l2.649 3c1.206 1.366 2.228 2.524 2.919 3.498.671.947 1.39 2.194 1.234 3.66a5.05 5.05 0 0 1-1.436 3.017c-.967.978-2.28 1.275-3.418 1.404l2.671 2.839c1.854 1.97 3.414 3.627 4.386 5.015.955 1.362 1.896 3.232.976 5.24-.902 1.97-2.903 2.537-4.566 2.767-1.707.237-4.017.237-6.783.237H23.577c-2.568 0-4.732 0-6.346-.227-1.6-.225-3.485-.778-4.406-2.633-.94-1.89-.184-3.715.65-5.086.831-1.367 2.19-3.004 3.792-4.933l2.661-3.204c-.914-.104-1.933-.33-2.763-.976a5.05 5.05 0 0 1-1.943-4.43c.11-1.23.835-2.235 1.47-2.996.666-.8 1.612-1.752 2.738-2.887l3.361-3.386a4.2 4.2 0 0 1-1-.408c-1.965-1.135-2.978-3.427-2.39-5.656.247-.942.874-1.71 1.41-2.3.566-.625 1.347-1.375 2.279-2.27l6.488-6.238c.923-.887 1.766-1.698 2.543-2.267"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M35 37.188a2.917 2.917 0 0 1 2.917 2.916v23.334a2.917 2.917 0 1 1-5.833 0V40.104a2.917 2.917 0 0 1 2.917-2.916"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "ticket":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M29.012 8.021c-4.686 0-8.387 0-11.333.33-3.021.336-5.502 1.04-7.637 2.623a15.8 15.8 0 0 0-3.757 3.975C4.403 17.794 3.848 21.243 3.65 25.8c-.095 2.178 1.74 3.64 3.54 3.64 2.718 0 5.131 2.37 5.131 5.56s-2.413 5.56-5.13 5.56c-1.801 0-3.636 1.462-3.541 3.64.198 4.557.753 8.007 2.635 10.851a15.8 15.8 0 0 0 3.757 3.976c2.135 1.582 4.616 2.286 7.637 2.623 2.946.329 6.647.329 11.333.329h11.977c4.687 0 8.388 0 11.334-.329 3.02-.337 5.502-1.04 7.637-2.623a15.8 15.8 0 0 0 3.757-3.976c1.882-2.845 2.437-6.294 2.635-10.853l.002-.095V25.898q0-.048-.002-.095c-.198-4.56-.753-8.009-2.635-10.854a15.8 15.8 0 0 0-3.757-3.975c-2.135-1.583-4.616-2.287-7.637-2.624-2.947-.329-6.647-.329-11.333-.329z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M35 35a2.917 2.917 0 0 0 2.917 2.917h11.666a2.917 2.917 0 1 0 0-5.833H37.917A2.917 2.917 0 0 0 35 35.001M23.334 46.667a2.917 2.917 0 0 0 2.917 2.916h23.333a2.917 2.917 0 1 0 0-5.833H26.25a2.917 2.917 0 0 0-2.917 2.917"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "raffle-ticket":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18.333 7.399c-.055-1.285-.212-2.122-.65-2.783a3.9 3.9 0 0 0-.924-.979c-.972-.72-2.343-.72-5.086-.72H8.328c-2.743 0-4.115 0-5.087.72-.36.267-.672.598-.924.979-.438.661-.594 1.498-.65 2.783-.01.22.18.387.387.387 1.155 0 2.091.991 2.091 2.214s-.936 2.213-2.09 2.213c-.208 0-.397.168-.388.388.056 1.285.212 2.121.65 2.783.252.38.565.712.924.979.972.72 2.344.72 5.087.72h3.345c2.743 0 4.114 0 5.086-.72.36-.267.673-.598.925-.979.437-.662.594-1.498.65-2.783z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M10.833 10h3.334M7.5 13.334h6.667"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "airplane":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M49.268 11.925c3.934-1.723 7.566-.847 10.747.04 1.333.371 2.825.785 3.744 1.449a6.28 6.28 0 0 1 2.568 4.396c.147 1.333-.276 2.672-.603 3.947-.812 3.167-1.865 6.727-5.357 9.237-1.312.942-3.334 1.98-4.95 2.757a89 89 0 0 1-3.263 1.486l-21.02 9.028c-2.476 1.062-3.025 1.355-3.39 1.782-1.7 1.988-1.671 5.305-2.291 7.723-.312 1.215-1.18 2.55-2.175 3.519-.929.904-2.62 2.109-4.643 1.689-2.083-.433-2.758-2.35-2.99-4.209l-1.424-8.936c-.088-.551-.132-.827-.27-1.062-.137-.236-.355-.41-.791-.758l-7.148-5.7c-1.505-1.12-2.862-2.659-2.188-4.69.653-1.972 2.578-2.812 3.818-3.149 1.344-.365 2.936-.437 4.142-.1 2.448.683 5.335 2.368 7.953 1.905.566-.1 1.1-.425 3.266-2.008l18.434-13.449a88 88 0 0 1 2.936-2.045c1.491-.993 3.412-2.202 4.895-2.852"
              fill={iconFillColor}
            />
            <path
              d="M38.524 45.062c-1.147.493-1.72.74-1.955 1.247-.235.509-.05 1.105.32 2.297l3.642 11.746c.312 1.008.942 2.309 2.347 2.857 1.402.548 2.73.015 3.589-.478 1.491-.855 2.731-1.888 3.576-3.313.844-1.423 1.168-3.024 1.208-4.795l.303-13.36c.018-.817.027-1.226-.237-1.404s-.64-.017-1.39.306zM24.522 7.985c-1.627-.894-3.24-1.437-4.957-1.422-1.72.015-3.296.588-4.852 1.488-.894.517-2.045 1.423-2.272 2.943-.228 1.517.601 2.74 1.349 3.547l8.242 8.766c.84.893 1.26 1.34 1.81 1.39.549.052 1.044-.31 2.034-1.032l10.202-7.443c.667-.487 1-.73.98-1.05s-.382-.518-1.106-.915z"
              opacity=".4"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "water-drop":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M26.477 7.083c4.826-4.582 12.222-4.582 17.047 0 3.733 3.546 8.308 8.433 11.962 14.039 3.639 5.58 6.494 12.07 6.494 18.773 0 13.031-10.23 26.46-26.98 26.46-16.748 0-26.979-13.429-26.979-26.46 0-6.704 2.856-13.193 6.494-18.773 3.654-5.606 8.229-10.493 11.962-14.039"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M35 49.583a8.75 8.75 0 0 0 8.75-8.75 2.917 2.917 0 1 1 5.834 0c0 8.054-6.53 14.583-14.583 14.583a2.917 2.917 0 1 1 0-5.833"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "mortarboard":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M59.79 25.522c1.208 0 2.188.979 2.188 2.187v19.998c.245.553.565 1.151.954 1.88.258.483.547 1.023.865 1.646.84 1.643 1.747 3.629 2.288 5.905.36 1.515.576 3.519-.85 4.95-.669.67-1.493.985-2.219 1.146-.723.16-1.517.204-2.305.204h-1.84c-.79 0-1.584-.044-2.307-.204-.725-.161-1.55-.476-2.218-1.146-1.426-1.431-1.21-3.435-.85-4.95.54-2.276 1.447-4.262 2.287-5.905a96 96 0 0 1 .865-1.645c.39-.73.71-1.328.955-1.881V27.709c0-1.208.98-2.187 2.187-2.187M44.08 42.368c-1.617.573-3.193 1.072-4.621 1.436-1.314.335-2.929.67-4.46.67-1.53 0-3.146-.335-4.459-.67-1.428-.364-3.004-.863-4.621-1.436-2.07-.734-4.322-1.63-6.585-2.617-1.105-.48-2.31.486-2.055 1.663l1.736 8.04c.332 1.535 1.137 3.16 2.656 4.248 3.7 2.65 8.581 3.896 13.328 3.896s9.63-1.245 13.329-3.896c1.518-1.088 2.324-2.713 2.655-4.248l1.737-8.04c.255-1.177-.95-2.144-2.055-1.663a103 103 0 0 1-6.585 2.617"
              fill={iconFillColor}
            />
            <path
              d="M31.621 7.096c1.221-.31 2.409-.534 3.38-.534.97 0 2.158.223 3.379.534 1.26.321 2.703.776 4.24 1.32 3.075 1.091 6.619 2.578 9.979 4.185 3.35 1.602 6.583 3.355 9.01 4.988 1.205.812 2.285 1.643 3.089 2.458.402.408.787.863 1.082 1.359.287.481.575 1.145.575 1.927 0 .783-.288 1.447-.575 1.928-.295.496-.68.951-1.082 1.359-.804.815-1.884 1.646-3.09 2.457-2.426 1.634-5.659 3.387-9.01 4.99-3.36 1.606-6.903 3.093-9.979 4.183-1.536.545-2.98 1-4.24 1.32-1.22.311-2.407.534-3.378.534s-2.159-.223-3.38-.534c-1.259-.32-2.702-.775-4.239-1.32-3.075-1.09-6.62-2.577-9.98-4.184-3.35-1.602-6.583-3.355-9.01-4.989-1.204-.81-2.285-1.642-3.089-2.457-.402-.408-.787-.863-1.082-1.359-.286-.482-.575-1.145-.575-1.928s.289-1.446.575-1.927c.295-.496.68-.951 1.082-1.36.804-.814 1.885-1.645 3.09-2.457 2.426-1.633 5.659-3.386 9.01-4.988 3.36-1.607 6.904-3.094 9.979-4.184 1.537-.545 2.98-1 4.24-1.32"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "location-pin":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 70 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M14.122 17.547c3.53-8.49 11.982-13.9 20.88-13.9s17.35 5.41 20.88 13.9c3.283 7.894 1.503 14.636-2.184 20.38-3.044 4.742-7.5 8.965-11.462 12.72-.702.665-1.39 1.316-2.05 1.952a7.474 7.474 0 0 1-10.368 0l-.005-.004c-.698-.677-1.426-1.37-2.171-2.078-3.922-3.73-8.317-7.91-11.33-12.593-3.69-5.738-5.477-12.474-2.19-20.377"
              fill={iconFillColor}
            />
            <path
              d="M26.25 26.25a8.75 8.75 0 1 1 17.5 0 8.75 8.75 0 0 1-17.5 0M17.5 54.688a2.917 2.917 0 0 1 2.905 2.647c.05.056.136.139.276.249.52.41 1.454.907 2.868 1.378 2.796.932 6.845 1.559 11.452 1.559 4.606 0 8.655-.627 11.452-1.56 1.413-.47 2.347-.967 2.867-1.377.14-.11.226-.193.276-.249a2.917 2.917 0 0 1 5.821.27c0 2.081-1.268 3.6-2.486 4.56-1.251.986-2.88 1.746-4.634 2.331-3.537 1.179-8.238 1.858-13.296 1.858-5.059 0-9.76-.68-13.297-1.858-1.753-.584-3.383-1.345-4.633-2.33-1.218-.96-2.487-2.48-2.487-4.562a2.917 2.917 0 0 1 2.917-2.916"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "diamond-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M9.233 2.25h5.534c.76 0 1.268 0 1.756.119q.332.081.645.215c.462.199.857.503 1.437.95l.07.054.032.024c1.046.806 1.875 1.444 2.485 2.016.623.585 1.082 1.159 1.323 1.859.198.575.272 1.181.218 1.785-.067.737-.379 1.396-.848 2.096-.457.683-1.113 1.475-1.937 2.47L15.89 18.74c-.737.89-1.342 1.62-1.898 2.122-.583.526-1.209.889-1.992.889s-1.409-.363-1.992-.89c-.556-.5-1.161-1.231-1.898-2.12L4.052 13.84c-.824-.996-1.48-1.788-1.937-2.471-.47-.7-.781-1.359-.848-2.096-.054-.604.02-1.21.218-1.785.24-.7.7-1.274 1.323-1.859.61-.572 1.439-1.21 2.485-2.016l.032-.024.07-.055c.58-.446.975-.75 1.437-.949q.313-.134.645-.215c.488-.12.996-.12 1.756-.119"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.25 8.5a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1-.75-.75"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "stars":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M10 2.25c.345 0 .625.336.625.75 0 2.006.842 4.075 2.16 5.657 1.32 1.582 3.043 2.593 4.715 2.593.345 0 .625.336.625.75s-.28.75-.625.75c-1.672 0-3.396 1.01-4.714 2.593s-2.161 3.65-2.161 5.657c0 .414-.28.75-.625.75s-.625-.336-.625-.75c0-2.006-.842-4.075-2.16-5.657C5.894 13.76 4.171 12.75 2.5 12.75c-.345 0-.625-.336-.625-.75s.28-.75.625-.75c1.672 0 3.396-1.01 4.714-2.593S9.375 5.007 9.375 3c0-.414.28-.75.625-.75"
              fill="url(#a)"
            />
            <path
              d="M16.042 1.25c.178 0 .332.148.37.356l.196 1.04c.133.71.595 1.264 1.187 1.424l.866.235c.174.047.297.232.297.445s-.123.398-.296.445l-.867.235c-.592.16-1.054.714-1.187 1.424l-.195 1.04c-.04.208-.193.356-.371.356s-.332-.148-.372-.356l-.195-1.04c-.133-.71-.595-1.264-1.187-1.424l-.866-.235c-.174-.047-.297-.232-.297-.445s.123-.398.297-.445l.866-.235c.592-.16 1.054-.714 1.187-1.424l.196-1.04c.039-.208.193-.356.37-.356"
              fill="url(#b)"
            />
            <path
              d="M3.958 15.75c.178 0 .332.148.371.356l.196 1.04c.133.71.595 1.264 1.186 1.424l.867.235c.174.047.297.232.297.445s-.123.398-.297.445l-.867.235c-.591.16-1.053.714-1.187 1.424l-.195 1.04c-.039.208-.193.356-.37.356-.179 0-.333-.148-.372-.356l-.195-1.04c-.133-.71-.595-1.264-1.187-1.424l-.867-.235c-.173-.047-.296-.232-.296-.445s.123-.398.296-.445l.867-.235c.592-.16 1.054-.714 1.187-1.424l.195-1.04c.04-.208.193-.356.371-.356"
              fill="url(#c)"
            />
            <defs>
              <linearGradient
                id="a"
                x1="1.875"
                y1="-5.759"
                x2="24.928"
                y2="-.519"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#17AA5C" />
                <stop offset=".845" stopColor="#2DDF81" />
                <stop offset="1" stopColor="#17AA5C" />
              </linearGradient>
              <linearGradient
                id="b"
                x1="13.125"
                y1="-1.625"
                x2="21.401"
                y2=".256"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#17AA5C" />
                <stop offset=".845" stopColor="#2DDF81" />
                <stop offset="1" stopColor="#17AA5C" />
              </linearGradient>
              <linearGradient
                id="c"
                x1="1.042"
                y1="12.875"
                x2="9.317"
                y2="14.756"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#17AA5C" />
                <stop offset=".845" stopColor="#2DDF81" />
                <stop offset="1" stopColor="#17AA5C" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );

    case "mail-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.235 2.322c-1.63-.04-2.84-.04-4.47 0l-.063.002c-1.258.031-2.292.057-3.127.202-.885.154-1.626.454-2.254 1.084-.625.626-.924 1.356-1.075 2.227-.142.817-.164 1.827-.19 3.048l-.001.063a42 42 0 0 0 0 2.104l.001.063c.026 1.221.048 2.23.19 3.048.151.871.45 1.601 1.075 2.227.628.63 1.37.93 2.254 1.084.835.145 1.87.17 3.127.202l.063.002c1.63.04 2.84.04 4.47 0l.062-.002c1.258-.031 2.293-.057 3.127-.202.886-.154 1.627-.454 2.255-1.084.624-.626.923-1.356 1.075-2.227.142-.818.163-1.827.19-3.048v-.063c.019-.831.019-1.273 0-2.104v-.063c-.026-1.221-.048-2.23-.19-3.048-.152-.871-.45-1.601-1.075-2.227a3.5 3.5 0 0 0-1.172-.782.8.8 0 0 0-.208-.08 5.4 5.4 0 0 0-.875-.222c-.834-.145-1.869-.17-3.127-.202zm4.998 5.053c-.016-.338-.024-.507-.147-.574-.122-.068-.272.018-.573.188l-3.53 2C11.9 9.603 10.984 10 10 10c-.985 0-1.9-.397-2.984-1.01l-3.53-2c-.3-.171-.45-.256-.573-.189-.122.068-.13.237-.146.574a64 64 0 0 0-.047 1.608 40 40 0 0 0 0 2.034c.028 1.3.049 2.182.167 2.862.111.64.296 1.02.614 1.337.314.315.7.504 1.36.619.699.121 1.61.146 2.945.18 1.602.04 2.785.04 4.387 0 1.336-.034 2.247-.059 2.946-.18.66-.115 1.046-.304 1.36-.619.317-.318.503-.698.614-1.337.118-.68.14-1.562.167-2.862.017-.808.017-1.226 0-2.034a64 64 0 0 0-.047-1.608"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "checkmark-circle-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8.614.5a8.115 8.115 0 1 1 0 16.23 8.115 8.115 0 0 1 0-16.23Zm3.017 5.535a.21.21 0 0 0-.283-.082C10.167 6.6 9.152 7.876 8.44 8.966c-.258.396-.48.771-.657 1.09l-.317.569-.468-.454a6 6 0 0 0-.23-.211l-.22-.182a7 7 0 0 0-.467-.337l-.2-.124a.208.208 0 0 0-.203.364l.009.006.008.004.15.093.009.006c.11.073.265.18.436.316.345.272.748.653 1.013 1.095a.209.209 0 0 0 .368-.02l.004-.008.07-.146.001-.004a18 18 0 0 1 1.043-1.83c.705-1.079 1.673-2.28 2.759-2.875a.21.21 0 0 0 .083-.283Z"
              fill={iconFillColor}
              stroke="#fff"
            />
          </svg>
        </div>
      );

    case "cancel-circle-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".34"
              d="M8.5.885a7.615 7.615 0 1 1 0 15.23 7.615 7.615 0 0 1 0-15.23m-1.678 4.94a.708.708 0 0 0-.996.997l.049.054L7.499 8.5l-1.624 1.624a.708.708 0 0 0 1.002 1.002L8.5 9.502l1.624 1.624.054.048a.708.708 0 0 0 .997-.996l-.05-.054L9.502 8.5l1.625-1.624.049-.054a.708.708 0 0 0-.997-.996l-.054.048L8.5 7.498 6.876 5.874z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "clock":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            opacity="1"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 8v4l2.5 2.5"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "arrow-right-tail":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 25 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16.5 12.5h-12m8-4s4 2.946 4 4-4 4-4 4"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "user-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 41 41"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 8a8 8 0 0 1 8-8h25a8 8 0 0 1 8 8v25a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z"
              fill="#e83f5b"
              fillOpacity=".2"
            />
            <path
              d="M26.306 23.337q.177.104.423.242c.713.402 1.79 1.01 2.529 1.733.461.452.9 1.047.98 1.777.084.776-.254 1.504-.933 2.15-1.172 1.117-2.577 2.011-4.396 2.011h-8.818c-1.818 0-3.224-.894-4.396-2.01-.678-.647-1.017-1.375-.932-2.151.08-.73.518-1.325.98-1.777.738-.723 1.816-1.33 2.528-1.733.163-.091.307-.173.423-.242a11.41 11.41 0 0 1 11.612 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M15.25 15a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "selected-diamond-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M6.216 1.5h-.06c-.507 0-.846 0-1.17.08a3 3 0 0 0-.43.143c-.309.132-.572.335-.958.633l-.048.036-.02.016c-.698.537-1.251.963-1.657 1.344-.416.39-.722.772-.882 1.24a2.9 2.9 0 0 0-.146 1.19c.045.49.253.93.565 1.396.305.456.742.984 1.292 1.648l2.705 3.267c.491.593.895 1.08 1.266 1.414.389.35.806.593 1.328.593s.939-.242 1.328-.593c.37-.334.774-.821 1.265-1.414l2.705-3.267c.55-.664.987-1.192 1.292-1.648.313-.466.52-.905.565-1.397a2.9 2.9 0 0 0-.145-1.19c-.161-.467-.467-.85-.882-1.239-.407-.381-.96-.807-1.657-1.344l-.021-.016-.047-.036c-.387-.298-.65-.501-.958-.633a3 3 0 0 0-.43-.144c-.325-.08-.664-.08-1.17-.079zm.451 3.667a.5.5 0 0 0 0 1h2.667a.5.5 0 0 0 0-1z"
              fill="#fff"
            />
          </svg>
        </div>
      );

    case "diamond-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.855 2.788c.432-.333.648-.499.898-.606a2 2 0 0 1 .35-.117C5.37 2 5.653 2 6.217 2h3.57c.564 0 .846 0 1.112.065q.181.045.35.117c.25.107.466.273.898.606 1.43 1.102 2.146 1.653 2.392 2.366.109.317.15.65.12.982-.067.746-.632 1.428-1.762 2.792l-2.662 3.215C9.209 13.381 8.697 14 8 14s-1.209-.619-2.234-1.857L3.105 8.929C1.975 7.564 1.41 6.882 1.343 6.136c-.03-.331.011-.665.12-.982.246-.713.961-1.264 2.392-2.366Z"
              stroke="#17AA5C"
            />
            <path
              d="M6.666 5.667h2.667"
              stroke="#17AA5C"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "text-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.607 11.25H3.393M5 1.875v9.375m0-9.375c-.743 0-1.698.077-2.458.152-.322.032-.482.048-.625.104a1.07 1.07 0 0 0-.624.672c-.043.144-.043.307-.043.635M5 1.875c.743 0 1.698.077 2.458.152.322.032.482.048.625.104.296.118.534.374.624.672.043.144.043.307.043.635m3.571 9.687H10.18M11.25 7.5v5.625m0-5.625c-.495 0-1.132.051-1.639.101-.214.022-.321.032-.416.07a.72.72 0 0 0-.416.448c-.029.096-.029.205-.029.423m2.5-1.042c.495 0 1.132.051 1.639.101.214.022.321.032.416.07.197.078.356.25.416.448.029.096.029.205.029.423"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "user-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M15.072 2.188c2.738 0 4.889 0 6.568.225 1.72.232 3.086.715 4.159 1.788s1.556 2.438 1.788 4.159c.226 1.68.226 3.83.226 6.569v.143c0 2.738 0 4.889-.226 6.568-.232 1.72-.715 3.086-1.788 4.159s-2.438 1.556-4.159 1.788c-1.68.226-3.83.226-6.568.226h-.143c-2.739 0-4.89 0-6.569-.226-1.72-.232-3.086-.715-4.159-1.788S2.645 23.36 2.413 21.64c-.226-1.68-.226-3.83-.225-6.568v-.143c0-2.739 0-4.89.225-6.569.232-1.72.715-3.086 1.788-4.159S6.64 2.645 8.36 2.413c1.68-.226 3.83-.226 6.569-.225z"
              fill={iconFillColor}
            />
            <path
              d="M10.923 11.875a4.065 4.065 0 0 1 4.066-4.062 4.065 4.065 0 0 1 4.067 4.062 4.065 4.065 0 0 1-4.067 4.063 4.065 4.065 0 0 1-4.067-4.063M8.728 21.928a.94.94 0 0 1-.031-1.325c3.266-3.421 9.283-3.606 12.617.012a.938.938 0 0 1-.689 1.573H9.375a.93.93 0 0 1-.647-.26"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "cancel-01-small":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M14.085 2.915a.886.886 0 0 1 0 1.253l-9.917 9.916a.886.886 0 0 1-1.252-1.252l9.916-9.917a.885.885 0 0 1 1.253 0"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M2.916 2.915a.885.885 0 0 1 1.252 0l9.917 9.917a.886.886 0 0 1-1.253 1.252L2.916 4.168a.885.885 0 0 1 0-1.253"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "analytics-up":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M15.072 2.188c2.738 0 4.889 0 6.568.225 1.72.232 3.086.715 4.159 1.788s1.556 2.438 1.788 4.159c.226 1.68.226 3.83.226 6.569v.143c0 2.738 0 4.889-.226 6.568-.232 1.72-.715 3.086-1.788 4.159s-2.438 1.556-4.159 1.788c-1.68.226-3.83.226-6.568.226h-.143c-2.739 0-4.89 0-6.569-.226-1.72-.232-3.086-.715-4.159-1.788S2.645 23.36 2.413 21.64c-.226-1.68-.226-3.83-.225-6.568v-.143c0-2.739 0-4.89.225-6.569.232-1.72.715-3.086 1.788-4.159S6.64 2.645 8.36 2.413c1.68-.226 3.83-.226 6.569-.225z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8.75 19.063c.518 0 .938.42.938.937v2.5a.937.937 0 1 1-1.876 0V20c0-.518.42-.937.938-.937m6.25-1.25c.518 0 .938.42.938.937v3.75a.938.938 0 0 1-1.876 0v-3.75c0-.518.42-.937.938-.937m6.25-2.5c.518 0 .938.42.938.937v6.25a.938.938 0 0 1-1.875 0v-6.25c0-.518.42-.937.937-.937m-.444-8.539c-.344-.195-.693-.222-.982-.209a8 8 0 0 0-.85.11l-.042.007-1.585.261a.938.938 0 0 0 .306 1.85l.904-.149c-2.353 3.303-6.116 4.794-11.057 4.794a.938.938 0 0 0 0 1.874c5.403 0 9.873-1.68 12.665-5.694l.184.64a.938.938 0 1 0 1.802-.516l-.397-1.388-.013-.043a6 6 0 0 0-.255-.76 1.63 1.63 0 0 0-.68-.777"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "gift":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M23.159 7.813c.555 0 1.022 0 1.402.027.395.029.78.091 1.145.26a2.67 2.67 0 0 1 1.053.851c.255.353.35.733.391 1.098.038.331.038.728.038 1.156v.09c0 .429 0 .825-.038 1.156-.041.365-.136.745-.391 1.098-.27.373-.64.66-1.053.851-.366.169-.75.231-1.145.26-.38.027-.847.027-1.402.027H6.84c-.555 0-1.022 0-1.402-.027-.396-.029-.78-.091-1.145-.26a2.7 2.7 0 0 1-1.053-.851c-.255-.353-.35-.733-.391-1.098-.038-.331-.038-.727-.038-1.156v-.09c0-.428 0-.825.038-1.155.041-.366.136-.746.391-1.099.27-.373.64-.66 1.053-.851.366-.169.75-.231 1.145-.26.38-.028.847-.028 1.402-.027z"
              fill={iconFillColor}
            />
            <path
              d="M4.733 16.148c-.329-.056-.493-.083-.582-.008-.088.074-.088.228-.088.535v2.143c0 2.003 0 3.602.168 4.856.174 1.295.544 2.362 1.388 3.206s1.91 1.213 3.206 1.387c1.253.169 2.852.169 4.855.169a.07.07 0 0 0 .07-.07V16.748c0-.235 0-.353-.073-.427-.073-.073-.191-.073-.427-.073H6.799c-.52 0-1.036 0-1.473-.031a6 6 0 0 1-.593-.07m12.017.101c-.236 0-.354 0-.427.073-.073.074-.073.192-.073.427v11.618c0 .039.031.07.07.07 2.003 0 3.602 0 4.855-.169 1.296-.174 2.363-.543 3.206-1.387.844-.844 1.214-1.91 1.388-3.206.169-1.254.169-2.853.169-4.856v-2.143c0-.307 0-.46-.09-.535-.088-.075-.252-.048-.581.008a6 6 0 0 1-.593.069c-.437.031-.952.031-1.473.031z"
              opacity=".5"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.732 1.563A3.48 3.48 0 0 0 6.25 5.045a5.27 5.27 0 0 0 5.268 5.268h6.964a5.27 5.27 0 0 0 5.268-5.268 3.48 3.48 0 0 0-3.482-3.482h-.447A6.06 6.06 0 0 0 15 3.943a6.06 6.06 0 0 0-4.821-2.38zm4.018 6.071a3.57 3.57 0 0 0-3.571-3.571h-.447a.98.98 0 0 0-.982.982 2.77 2.77 0 0 0 2.768 2.768h2.232zm2.5.179h2.232a2.77 2.77 0 0 0 2.768-2.768.98.98 0 0 0-.982-.982h-.447a3.57 3.57 0 0 0-3.571 3.571z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "user-group":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.38 16.434c-.36.193-.711.394-.97.554-.618.361-1.783 1.042-2.624 1.897-.543.552-1.256 1.47-1.39 2.732-.04.39-.022.762.045 1.117s.101.532.011.625-.239.07-.538.025c-1.28-.195-2.145-.893-2.854-1.653-.531-.57-.805-1.223-.737-1.923.064-.657.415-1.186.766-1.573.554-.61 1.371-1.127 1.86-1.437q.159-.1.264-.17a7.64 7.64 0 0 1 6.106-1.094c.485.12.727.179.749.35.021.17-.216.297-.689.55M8.11 6.608c.236.036.355.053.416.152.06.098.018.23-.067.49a6.9 6.9 0 0 0-.334 2.125c0 1.55.513 2.98 1.378 4.13.165.22.248.33.222.442-.025.113-.131.168-.343.28A4.062 4.062 0 1 1 8.11 6.608m12.511 9.826c.36.193.71.394.97.554.618.361 1.782 1.042 2.623 1.897.543.552 1.257 1.47 1.39 2.732.04.39.022.762-.045 1.117-.067.354-.1.532-.01.625.089.093.239.07.538.025 1.28-.195 2.144-.893 2.854-1.654.53-.568.805-1.222.737-1.922-.064-.657-.415-1.186-.766-1.573-.555-.61-1.372-1.128-1.861-1.437l-.263-.17a7.64 7.64 0 0 0-6.106-1.094c-.485.12-.728.179-.749.35s.215.297.688.55m-.124-2.929c-.165.22-.247.329-.222.442.026.113.132.168.344.28a4.063 4.063 0 1 0 1.272-7.619c-.237.036-.355.053-.416.152-.061.098-.019.23.066.49a6.89 6.89 0 0 1-1.044 6.255"
              opacity=".4"
              fill={iconFillColor}
            />
            <path
              d="M9.614 18.092a10.26 10.26 0 0 1 10.777 0q.147.09.362.215c.64.374 1.657.969 2.35 1.674.436.443.87 1.047.95 1.8.084.804-.257 1.55-.91 2.195-1.076 1.065-2.41 1.962-4.16 1.962h-7.96c-1.75 0-3.084-.897-4.161-1.962-.652-.645-.994-1.39-.91-2.196.08-.752.514-1.356.95-1.799.694-.705 1.71-1.3 2.35-1.675q.215-.123.362-.214m.076-8.717a5.313 5.313 0 1 1 10.625 0 5.313 5.313 0 0 1-10.625 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "fav-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M15.072 2.188c2.738 0 4.889 0 6.568.225 1.72.232 3.086.715 4.159 1.788s1.556 2.438 1.788 4.159c.226 1.68.226 3.83.226 6.569v.143c0 2.738 0 4.889-.226 6.568-.232 1.72-.715 3.086-1.788 4.159s-2.438 1.556-4.159 1.788c-1.68.226-3.83.226-6.568.226h-.143c-2.739 0-4.89 0-6.569-.226-1.72-.232-3.086-.715-4.159-1.788S2.645 23.36 2.413 21.64c-.226-1.68-.226-3.83-.225-6.568v-.143c0-2.739 0-4.89.225-6.569.232-1.72.715-3.086 1.788-4.159S6.64 2.645 8.36 2.413c1.68-.226 3.83-.226 6.569-.225z"
              fill={iconFillColor}
            />
            <path
              d="M15.083 9.293c1.14-.856 3.02-1.353 5.07-.095 1.478.905 2.253 2.757 1.98 4.799-.277 2.06-1.6 4.32-4.288 6.309-.873.647-1.695 1.257-2.845 1.257s-1.973-.61-2.846-1.257c-2.688-1.99-4.01-4.248-4.287-6.309-.274-2.042.501-3.894 1.978-4.8 2.05-1.257 3.93-.76 5.071.096l.083.063z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "mail-love-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M7.567 1.489a97 97 0 0 1 4.866 0l.049.001c1.27.032 2.293.058 3.112.2.858.15 1.556.437 2.145 1.028.586.589.871 1.276 1.018 2.12.14.803.16 1.801.187 3.037l.001.049c.018.83.018 1.655 0 2.486l-.003.138a2 2 0 0 1-.005.139c-.027.176-.181.262-.346.191a2 2 0 0 1-.143-.083c-1.175-.7-2.331-.703-3.255-.38a.7.7 0 0 1-.193.053.7.7 0 0 1-.193-.052c-.924-.324-2.08-.321-3.255.38-1.345.801-1.927 2.36-1.718 3.875.064.462.21.941.42 1.403.174.382.26.573.187.687s-.27.115-.66.114a97 97 0 0 1-2.214-.03l-.049-.002c-1.27-.032-2.293-.058-3.112-.2-.858-.15-1.556-.436-2.145-1.027-.586-.59-.871-1.277-1.018-2.12-.14-.804-.16-1.802-.187-3.037l-.001-.05a58 58 0 0 1 0-2.485l.001-.05c.026-1.235.048-2.233.187-3.036.147-.844.432-1.531 1.018-2.12.59-.592 1.287-.878 2.145-1.027.819-.143 1.841-.169 3.112-.2z"
              fill={iconFillColor}
            />
            <path
              d="M13.743 5.533a.833.833 0 1 1 .848 1.434l-2.452 1.45c-.73.431-1.398.75-2.139.75s-1.41-.319-2.139-.75l-2.452-1.45a.833.833 0 0 1 .849-1.434l2.451 1.45c.7.413 1.032.517 1.291.517s.59-.104 1.291-.518zM15 11.908c.644-.458 1.683-.71 2.807-.04.839.501 1.274 1.521 1.12 2.633-.154 1.12-.89 2.322-2.342 3.367-.462.333-.934.674-1.585.674s-1.124-.341-1.585-.674c-1.453-1.045-2.188-2.247-2.343-3.367-.153-1.112.281-2.132 1.12-2.632 1.124-.67 2.164-.42 2.808.039"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "notification-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.292 4.375a3.333 3.333 0 1 1 6.666 0 3.333 3.333 0 0 1-6.666 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M18.125 10.464c0 1.826 0 3.26-.15 4.38-.155 1.147-.477 2.057-1.192 2.772-.716.715-1.626 1.038-2.773 1.192-1.12.15-2.553.15-4.379.15h-.095c-1.826 0-3.26 0-4.38-.15-1.147-.154-2.057-.477-2.772-1.192s-1.038-1.625-1.192-2.773c-.15-1.12-.15-2.553-.15-4.379v-.095c0-1.826 0-3.26.15-4.379.154-1.147.477-2.057 1.192-2.773C3.1 2.502 4.01 2.18 5.157 2.025c1.12-.15 2.553-.15 4.379-.15h1.016c.514 0 .77 0 .87.137.1.136.012.415-.165.971a4.583 4.583 0 0 0 5.776 5.755c.543-.175.815-.263.952-.163s.138.35.14.85z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M5.208 9.167c0-.345.28-.625.625-.625h3.334a.625.625 0 0 1 0 1.25H5.833a.625.625 0 0 1-.625-.625m0 4.166c0-.345.28-.625.625-.625H12.5a.625.625 0 0 1 0 1.25H5.833a.625.625 0 0 1-.625-.625"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "help-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M10.048 1.458c1.825 0 3.26 0 4.379.15 1.147.155 2.057.478 2.772 1.193s1.038 1.625 1.192 2.772c.15 1.12.15 2.554.15 4.38v.095c0 1.825 0 3.26-.15 4.379-.154 1.147-.477 2.057-1.192 2.772s-1.625 1.038-2.772 1.192c-1.12.15-2.554.15-4.38.15h-.095c-1.825 0-3.26 0-4.379-.15-1.147-.154-2.057-.477-2.772-1.192s-1.038-1.625-1.192-2.772c-.15-1.12-.15-2.554-.15-4.38v-.095c0-1.825 0-3.26.15-4.379.154-1.147.477-2.057 1.192-2.772s1.625-1.038 2.772-1.192c1.12-.15 2.554-.15 4.38-.15z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10 7.083a.833.833 0 0 0-.833.834.833.833 0 1 1-1.667 0 2.5 2.5 0 1 1 4.603 1.351c-.15.234-.325.456-.48.649l-.086.106c-.128.159-.243.3-.349.446-.263.362-.355.595-.355.781a.833.833 0 0 1-1.666 0c0-.735.36-1.33.674-1.762.133-.183.28-.364.408-.523l.075-.093a6 6 0 0 0 .378-.506A.833.833 0 0 0 10 7.083m-.833 6.667c0-.46.371-.833.83-.833h.007c.458 0 .83.373.83.833s-.372.833-.83.833h-.008a.83.83 0 0 1-.83-.833"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "mail-account-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M12.433 1.489a97 97 0 0 0-4.866 0l-.049.001c-1.27.032-2.293.058-3.112.2-.858.15-1.556.436-2.145 1.028-.586.589-.871 1.276-1.018 2.12-.14.803-.16 1.801-.187 3.037l-.001.049a57 57 0 0 0 0 2.486l.001.049c.026 1.235.048 2.233.187 3.037.147.843.432 1.53 1.018 2.12.59.59 1.287.877 2.145 1.027.819.142 1.841.168 3.112.2l.049.001q1.01.025 2.018.03c.113 0 .206-.09.22-.203.1-.814.622-1.335.89-1.568.438-.38 1.149-.732 1.391-.852l.017-.009a.28.28 0 0 0 .087-.415 3.542 3.542 0 1 1 6.016-3.66.7.7 0 0 0 .087.16.23.23 0 0 0 .112.072c.036.01.08.01.167.01.12 0 .18 0 .227-.02a.25.25 0 0 0 .129-.127c.021-.047.022-.106.024-.226q.015-1.055-.007-2.112l-.001-.05c-.026-1.235-.048-2.232-.187-3.036-.147-.844-.432-1.531-1.018-2.12-.59-.591-1.287-.878-2.145-1.027-.819-.143-1.841-.169-3.112-.2z"
              fill={iconFillColor}
            />
            <path
              d="M5.116 5.42a.833.833 0 0 1 1.142-.294l2.451 1.45c.7.413 1.033.517 1.291.517.259 0 .59-.104 1.291-.518l2.452-1.45a.833.833 0 0 1 .848 1.436l-2.452 1.45c-.73.43-1.397.749-2.139.749s-1.41-.319-2.139-.75L5.409 6.56a.833.833 0 0 1-.293-1.14m7.557 9.935a5.08 5.08 0 0 1 4.648 0c.258.128.847.422 1.159.693.194.168.425.428.468.777.048.384-.15.716-.454.973-.466.393-1.068.744-1.864.744h-3.266c-.796 0-1.398-.35-1.864-.744-.304-.257-.502-.589-.455-.973.043-.349.275-.61.47-.777.31-.27.9-.565 1.158-.693m.032-3.688a2.292 2.292 0 1 1 4.584 0 2.292 2.292 0 0 1-4.584 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "call-incoming-04":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M17.673 2.327a.833.833 0 0 1 0 1.179l-3.578 3.577h1.322a.833.833 0 1 1 0 1.667h-3.334a.833.833 0 0 1-.833-.833V4.583a.833.833 0 0 1 1.667 0v1.322l3.577-3.578a.833.833 0 0 1 1.179 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="m7.576 4.213-.211-.474c-.284-.64-.426-.96-.66-1.186a1.7 1.7 0 0 0-.535-.348c-.302-.122-.652-.122-1.352-.122-1.042 0-1.563 0-1.97.253a1.8 1.8 0 0 0-.616.682c-.21.43-.163.903-.067 1.85q1.19 11.775 12.968 12.967c.946.096 1.42.144 1.849-.067.263-.13.527-.368.682-.617.253-.406.253-.927.253-1.969 0-.7 0-1.05-.122-1.351a1.7 1.7 0 0 0-.348-.536c-.226-.234-.546-.376-1.185-.66l-.475-.211c-.56-.25-.841-.374-1.122-.397-.3-.025-.6.03-.87.161-.253.123-.47.34-.904.774-.427.426-.64.64-.918.765-.27.123-.65.175-.943.13-.302-.047-.523-.172-.966-.422-1.57-.886-2.613-1.928-3.499-3.499-.25-.443-.375-.664-.421-.966a1.8 1.8 0 0 1 .129-.943c.125-.278.339-.491.765-.918.434-.434.651-.65.774-.904.13-.27.187-.57.161-.87-.023-.28-.148-.561-.397-1.122"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "file-edit":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16.25 26.033V27.5h1.467c.512 0 .768 0 .998-.096.23-.095.41-.276.773-.637l6.029-6.03c.341-.342.512-.512.603-.696a1.25 1.25 0 0 0 0-1.112c-.091-.184-.262-.355-.603-.696s-.512-.512-.696-.603a1.25 1.25 0 0 0-1.112 0c-.184.091-.354.262-.696.603l-6.03 6.03c-.361.362-.542.543-.637.773-.096.23-.096.486-.096.997Z"
              stroke={iconStrokeColor}
              strokeWidth="1.875"
              strokeLinejoin="round"
            />
            <path
              opacity=".4"
              d="M23.75 13.32v4.18l-6.766 6.763c-.362.362-.543.543-.638.773-.096.23-.096.486-.096.997v1.456c-.75.01-1.58.01-2.5.01-4.714 0-7.07 0-8.535-1.464S3.75 22.214 3.75 17.5v-5.68c0-4.057 0-6.085 1.108-7.458a5 5 0 0 1 .754-.755C6.986 2.5 9.014 2.5 13.07 2.5c.882 0 1.323 0 1.727.142L15 3.75c0 3.535 0 5.303 1.099 6.402 1.098 1.098 2.866 1.098 6.401 1.098l1.06.079c.19.46.19.97.19 1.992"
              fill={iconFillColor}
            />
            <path
              d="M23.75 13.75s0-1.962-.19-2.421c-.19-.46-.551-.821-1.274-1.544l-5.92-5.92c-.624-.624-.936-.936-1.322-1.12a3 3 0 0 0-.247-.103c-.404-.142-.845-.142-1.727-.142-4.056 0-6.084 0-7.458 1.107a5 5 0 0 0-.754.755C3.75 5.735 3.75 7.763 3.75 11.82v5.68c0 4.714 0 7.07 1.465 8.535 1.329 1.33 3.392 1.452 7.285 1.464M15 3.125v.625c0 3.535 0 5.303 1.099 6.402 1.098 1.098 2.866 1.098 6.401 1.098h.625"
              stroke={iconStrokeColor}
              strokeWidth="1.875"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "bubble-chat-fav":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M15 26.417c6.903 0 12.5-5.355 12.5-11.959 0-2.02-.524-3.922-1.448-5.591a10 10 0 0 1-1.722 1.548c-.773.557-1.16.835-1.83.835s-1.057-.278-1.83-.835c-4-2.878-3.672-6.282-1.977-7.384A13 13 0 0 0 15 2.5C8.097 2.5 2.5 7.854 2.5 14.458c0 3.173 1.292 6.056 3.399 8.196.463.471.773 1.114.648 1.777a6.6 6.6 0 0 1-1.358 2.935 8.12 8.12 0 0 0 5.28-.82c.568-.302.851-.453 1.052-.484.2-.03.487.023 1.06.131a13 13 0 0 0 2.419.224"
              fill={iconFillColor}
            />
            <path
              d="M14.375 2.5C7.763 2.812 2.5 8.044 2.5 14.45c0 3.175 1.292 6.06 3.399 8.201.463.471.773 1.115.648 1.778a6.6 6.6 0 0 1-1.358 2.937 8.12 8.12 0 0 0 5.28-.821c.568-.302.851-.453 1.052-.484.2-.03.487.023 1.06.131a13 13 0 0 0 2.419.224c6.903 0 12.5-5.358 12.5-11.965q0-.357-.022-.71"
              stroke={iconStrokeColor}
              strokeWidth="1.875"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18.769 2.983c1.34-.8 2.51-.477 3.214.036.288.21.432.316.517.316s.229-.105.517-.316c.703-.513 1.874-.835 3.214-.036 1.76 1.05 2.158 4.512-1.9 7.433-.774.556-1.16.834-1.831.834-.67 0-1.057-.278-1.83-.835-4.06-2.92-3.661-6.382-1.901-7.432Z"
              stroke={iconStrokeColor}
              strokeWidth="1.875"
              strokeLinecap="round"
            />
            <path
              d="M14.994 15h.012m4.983 0H20m-10 0h.011"
              stroke={iconStrokeColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "hold-phone":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M22.5 10.07V5.536A.536.536 0 0 0 21.964 5a3.22 3.22 0 0 0-3.214 3.22v8.03c0 2.946 0 4.42-.916 5.335-.915.915-2.388.915-5.334.915l-2.505-.035 4.549 2.875c.3.188.558.438.755.733l.951 1.427 10-2.5c-.804-1.608-2.5-3.72-2.5-5.59 0-2.123.459-4.742-.528-6.716-.417-.833-.722-1.677-.722-2.624"
              fill={iconStrokeColor}
            />
            <path
              d="M26.25 25c-.804-1.608-2.5-3.72-2.5-5.59 0-2.123.459-4.742-.528-6.716-.416-.833-.722-1.677-.722-2.624V5.536A.536.536 0 0 0 21.964 5a3.214 3.214 0 0 0-3.214 3.214M10 22.5l4.544 2.84c.3.188.558.438.755.733l.951 1.427"
              stroke={iconStrokeColor}
              strokeWidth="1.875"
              strokeLinecap="round"
            />
            <path
              d="M6.284 18.75c.069 1.37.272 2.226.881 2.835.915.915 2.388.915 5.335.915s4.42 0 5.334-.915c.916-.916.916-2.389.916-5.335v-7.5c0-2.946 0-4.42-.916-5.335C16.92 2.5 15.446 2.5 12.5 2.5c-2.947 0-4.42 0-5.335.915-.609.609-.812 1.464-.88 2.835"
              stroke={iconStrokeColor}
              strokeWidth="1.875"
              strokeLinejoin="round"
            />
            <path
              d="M7.188 6.25H5.313a1.562 1.562 0 1 0 0 3.125h1.875a1.562 1.562 0 1 0 0-3.125m1.25 3.125H5.312a1.562 1.562 0 1 0 0 3.125h3.125a1.562 1.562 0 1 0 0-3.125M7.188 12.5H5.313a1.562 1.562 0 1 0 0 3.125h1.875a1.562 1.562 0 1 0 0-3.125m-.625 3.125h-1.25a1.562 1.562 0 1 0 0 3.125h1.25a1.562 1.562 0 1 0 0-3.125"
              opacity=".4"
              fill={iconFillColor}
            />
            <path
              d="M12.5 18.75h.011"
              stroke={iconStrokeColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5.313 9.375h1.875a1.562 1.562 0 1 0 0-3.125H5.313a1.562 1.562 0 1 0 0 3.125Zm0 0h3.125a1.562 1.562 0 1 1 0 3.125H5.312m0-3.125a1.562 1.562 0 1 0 0 3.125m0 0h1.875a1.562 1.562 0 1 1 0 3.125H5.313m0-3.125a1.562 1.562 0 1 0 0 3.125m0 0h1.25a1.562 1.562 0 1 1 0 3.125h-1.25a1.562 1.562 0 1 1 0-3.125Z"
              stroke={iconStrokeColor}
              strokeWidth="1.875"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "dots":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 6.615a1.615 1.615 0 1 1 3.23 0 1.615 1.615 0 0 1-3.23 0M10 12a1.615 1.615 0 1 1 3.23 0A1.615 1.615 0 0 1 10 12m0 5.385a1.615 1.615 0 1 1 3.23 0 1.615 1.615 0 0 1-3.23 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "fb-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="24"
            height="25"
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.32.694A3.17 3.17 0 0 0 .153 3.86v17.28a3.17 3.17 0 0 0 3.167 3.167h7.217v-8.64h-.881a1.44 1.44 0 0 1 0-2.88h.876l-.012-3.152a3.744 3.744 0 0 1 3.744-3.758h3.455a1.44 1.44 0 1 1 0 2.88h-3.455a.864.864 0 0 0-.864.867l.012 3.164h2.003a1.44 1.44 0 1 1 0 2.88h-1.998v8.64H20.6a3.17 3.17 0 0 0 3.167-3.168V3.86A3.17 3.17 0 0 0 20.6.694z"
              fill="#3F65EF"
            />
          </svg>
        </div>
      );

    case "fb-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M24.179 2.867h-3.875a6.46 6.46 0 0 0-6.458 6.459V13.2H9.97v5.167h3.875v10.334h5.166V18.367h3.875L24.18 13.2h-5.167V9.327a1.29 1.29 0 0 1 1.292-1.292h3.875z"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "instagram-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 31"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21.32 2.784H9.235c-3.337 0-6.042 2.798-6.042 6.25v12.5c0 3.452 2.705 6.25 6.042 6.25h12.083c3.337 0 6.042-2.798 6.042-6.25v-12.5c0-3.452-2.705-6.25-6.042-6.25"
              stroke={iconStrokeColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20.111 14.496a5.15 5.15 0 0 1-.49 3.037 4.9 4.9 0 0 1-2.118 2.163 4.7 4.7 0 0 1-2.941.47 4.78 4.78 0 0 1-2.65-1.4 5.06 5.06 0 0 1-1.354-2.742 5.15 5.15 0 0 1 .455-3.042 4.92 4.92 0 0 1 2.09-2.19 4.7 4.7 0 0 1 2.936-.508 4.78 4.78 0 0 1 2.709 1.41 5.07 5.07 0 0 1 1.363 2.802m1.813-6.087h.012"
              stroke={iconStrokeColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "twitter-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 31"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m11.975 13.753 7.073-8.47h-1.676l-6.142 7.354-4.905-7.353H.667l7.418 11.12-7.418 8.88h1.676l6.486-7.765 5.18 7.765h5.658zM9.679 16.5l-.752-1.107-5.98-8.81h2.575l4.826 7.11.751 1.107 6.273 9.242h-2.574z"
              fill="#fff"
            />
          </svg>
        </div>
      );

    case "linkedin-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 28 27"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18.89 8.95c1.79 0 3.506.686 4.772 1.905a6.38 6.38 0 0 1 1.977 4.596v7.583h-4.5v-7.583c0-.575-.237-1.126-.659-1.532a2.3 2.3 0 0 0-1.59-.635c-.598 0-1.17.228-1.592.635a2.13 2.13 0 0 0-.659 1.532v7.583h-4.5v-7.583a6.38 6.38 0 0 1 1.977-4.597 6.88 6.88 0 0 1 4.773-1.903M7.64 10.034h-4.5v13h4.5zm-2.25-3.25c1.242 0 2.25-.97 2.25-2.167S6.631 2.451 5.39 2.451c-1.243 0-2.25.97-2.25 2.166 0 1.197 1.007 2.167 2.25 2.167"
              stroke={iconStrokeColor}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "linkedin-share-round":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 43 43"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 21.667C0 33.449 9.551 43 21.333 43s21.334-9.551 21.334-21.333S33.115.333 21.333.333 0 9.885 0 21.667"
              fill="#2867B2"
            />
            <path
              d="M15.467 32.334h-4.533V18.067h4.533zM13.2 16.067c-1.466 0-2.533-1.066-2.533-2.533S11.867 11 13.2 11c1.467 0 2.534 1.066 2.534 2.533s-1.067 2.533-2.534 2.533M32 32.334h-4.533V24.6c0-2.266-.933-2.933-2.267-2.933s-2.666 1.067-2.666 3.067v7.6H18V18.067h4.267v2c.4-.933 2-2.4 4.267-2.4 2.533 0 5.2 1.467 5.2 5.867v8.8z"
              fill="#fff"
            />
          </svg>
        </div>
      );

    case "bluesky-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 21 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.75 10.364c-.09-.167-3.788-7.08-7.08-7.08-1.807 0-1.25 4.167-.834 6.25.169.842.833 3.333 4.583 2.917 0 0-3.333.416-3.333 2.5 0 1.25 2.083 3.333 3.75 3.333 1.63 0 2.863-3.595 2.913-3.745.051.15 1.283 3.745 2.915 3.745 1.666 0 3.749-2.083 3.749-3.333 0-2.084-3.333-2.5-3.333-2.5 3.75.416 4.414-2.075 4.582-2.917.417-2.083.974-6.25-.833-6.25-3.292 0-6.991 6.914-7.08 7.08Z"
              stroke={iconStrokeColor}
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "mastodon-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 21 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.085 12.034V7.451a2.083 2.083 0 0 0-4.166 0m0 0v2.916m0-2.916a2.083 2.083 0 1 0-4.167 0v4.583"
              stroke={iconStrokeColor}
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.751 14.947c1.675 0 3.242-.257 4.58-.703 1.36-.453 2.087-1.834 2.087-3.268V7.053c0-1.813-.975-3.538-2.727-4.007-1.418-.38-3.044-.595-4.773-.595s-3.355.215-4.773.595c-1.752.47-2.727 2.194-2.727 4.007v5.811c0 6.665 6.667 6.248 6.667 6.248 2.083 0 3.333-.828 3.333-.828v-.833s-1.25.412-3.333.412c-4.434 0-3.284-3.75-3.284-3.75 1.415.527 3.118.834 4.95.834"
              stroke={iconStrokeColor}
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "whatsapp-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 27 27"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18.483 15.45c-.216-.108-1.625-.758-1.841-.866-.217-.108-.434-.108-.65.108-.217.217-.65.867-.867 1.084-.108.216-.325.216-.542.108a8.9 8.9 0 0 1-2.167-1.3 12.5 12.5 0 0 1-1.516-1.842c-.109-.216 0-.433.108-.541.109-.109.217-.325.434-.434.108-.108.216-.325.216-.433a.33.33 0 0 0 0-.433c-.108-.109-.65-1.409-.867-1.95-.108-.759-.325-.759-.541-.759h-.542c-.216 0-.542.217-.65.325q-.975.976-.975 2.275c.108.975.434 1.95 1.083 2.817 1.192 1.733 2.709 3.142 4.55 4.008.542.217.976.434 1.517.542.542.217 1.084.217 1.733.108.759-.108 1.409-.65 1.842-1.3.217-.433.217-.866.108-1.3zm2.709-9.858a10.79 10.79 0 0 0-15.276 0c-3.466 3.467-4.116 8.775-1.733 13l-1.516 5.525 5.741-1.516c1.625.866 3.359 1.3 5.092 1.3a10.68 10.68 0 0 0 10.725-10.725c.108-2.817-1.084-5.525-3.033-7.584M18.267 20.76c-1.409.867-3.034 1.408-4.767 1.408-1.625 0-3.142-.433-4.55-1.191l-.325-.217-3.359.867.867-3.25-.216-.325c-2.6-4.334-1.3-9.75 2.925-12.459s9.641-1.3 12.241 2.817c2.6 4.225 1.409 9.75-2.816 12.35"
              fill="#fff"
            />
          </svg>
        </div>
      );

    case "mail-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 27 27"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.611 17.617a4.333 4.333 0 1 0 0-8.666 4.333 4.333 0 0 0 0 8.666"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M17.945 8.95v5.417a3.25 3.25 0 0 0 6.5 0v-1.083a10.833 10.833 0 1 0-4.247 8.602"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "qr-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 27 27"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.612 23.034H5.278a1.084 1.084 0 0 1-1.083-1.083v-4.334a1.083 1.083 0 1 0-2.167 0v4.334a3.25 3.25 0 0 0 3.25 3.25h4.334a1.083 1.083 0 1 0 0-2.167m15.166-6.5a1.083 1.083 0 0 0-1.083 1.083v4.334a1.083 1.083 0 0 1-1.083 1.083h-4.334a1.083 1.083 0 1 0 0 2.167h4.334a3.25 3.25 0 0 0 3.25-3.25v-4.334a1.083 1.083 0 0 0-1.084-1.083M22.612 1.367h-4.334a1.083 1.083 0 0 0 0 2.167h4.334a1.083 1.083 0 0 1 1.083 1.083v4.334a1.083 1.083 0 1 0 2.167 0V4.617a3.25 3.25 0 0 0-3.25-3.25m-19.5 8.667A1.083 1.083 0 0 0 4.195 8.95V4.617a1.083 1.083 0 0 1 1.083-1.083h4.334a1.083 1.083 0 0 0 0-2.167H5.278a3.25 3.25 0 0 0-3.25 3.25v4.334a1.083 1.083 0 0 0 1.084 1.083M11.778 5.7H7.445a1.083 1.083 0 0 0-1.083 1.083v4.333A1.083 1.083 0 0 0 7.445 12.2h4.333a1.083 1.083 0 0 0 1.084-1.083V6.784A1.084 1.084 0 0 0 11.778 5.7m-1.083 4.333H8.528V7.867h2.167zm5.417 2.166h4.333a1.083 1.083 0 0 0 1.083-1.083V6.784A1.083 1.083 0 0 0 20.445 5.7h-4.333a1.083 1.083 0 0 0-1.084 1.083v4.333a1.083 1.083 0 0 0 1.084 1.083m1.083-4.333h2.167v2.167h-2.167zm-5.417 6.5H7.445a1.083 1.083 0 0 0-1.083 1.083v4.334a1.083 1.083 0 0 0 1.083 1.083h4.333a1.083 1.083 0 0 0 1.084-1.083V15.45a1.084 1.084 0 0 0-1.084-1.084M10.695 18.7H8.528v-2.167h2.167zm5.417-1.084a1.083 1.083 0 0 0 1.083-1.083 1.083 1.083 0 0 0 0-2.167h-1.083a1.083 1.083 0 0 0-1.084 1.083v1.084a1.084 1.084 0 0 0 1.084 1.083m4.333-3.25a1.083 1.083 0 0 0-1.083 1.083v3.25a1.084 1.084 0 0 0 0 2.167h1.083a1.083 1.083 0 0 0 1.083-1.083V15.45a1.083 1.083 0 0 0-1.083-1.084M16.112 18.7a1.084 1.084 0 1 0 0 2.167 1.084 1.084 0 0 0 0-2.167"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "embed-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 28 27"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m18.222 19.784 6.75-6.5-6.75-6.5m-9 0-6.75 6.5 6.75 6.5"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "print-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 28 27"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath={`url(#id_${randomId})`}>
              <g clipPath={`url(#id2_${randomId})`} fill="#191F19">
                <path d="M22.853 6.789h-.702V4.184c0-1.995-1.685-3.618-3.757-3.618H9.176c-2.072 0-3.757 1.623-3.757 3.618v2.605h-.702C2.646 6.789.96 8.412.96 10.407v5.79c0 1.994 1.686 3.617 3.757 3.617h.702v3.28c0 1.198 1.011 2.172 2.254 2.172h12.224c1.243 0 2.254-.974 2.254-2.171v-3.28h.702c2.072 0 3.757-1.624 3.757-3.619v-5.789c0-1.995-1.685-3.618-3.757-3.618M6.922 4.184c0-1.197 1.011-2.171 2.254-2.171h9.218c1.243 0 2.254.974 2.254 2.17V6.79H6.922zm13.726 18.91c0 .4-.337.724-.751.724H7.673c-.414 0-.751-.324-.751-.723v-7.14h13.726zm4.459-6.898c0 1.197-1.011 2.171-2.254 2.171h-.702v-2.412h.451c.415 0 .752-.324.752-.724s-.337-.723-.752-.723H4.968c-.415 0-.752.324-.752.723 0 .4.337.724.752.724h.45v2.412h-.7c-1.244 0-2.255-.974-2.255-2.17v-5.79c0-1.197 1.011-2.17 2.254-2.17h18.136c1.243 0 2.254.973 2.254 2.17z" />
                <path d="M16.24 17.466h-4.91c-.508 0-.92.29-.92.65 0 .358.412.65.92.65h4.91c.508 0 .92-.292.92-.65 0-.36-.412-.65-.92-.65m0 2.6h-4.91c-.508 0-.92.582-.92 1.3 0 .717.412 1.3.92 1.3h4.91c.508 0 .92-.583.92-1.3s-.412-1.3-.92-1.3m-9.309-10.4H4.44c-.43 0-.779.291-.779.65s.35.65.779.65h2.492c.43 0 .78-.291.78-.65s-.35-.65-.78-.65" />
              </g>
            </g>
            <defs>
              <clipPath id={`id_${randomId}`}>
                <path fill="#fff" d="M.333.284h27v26h-27z" />
              </clipPath>
              <clipPath id={`id2_${randomId}`}>
                <path fill="#fff" d="M.96.566h27v26h-27z" />
              </clipPath>
            </defs>
          </svg>
        </div>
      );

    case "sponsor-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 21 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.033 19.116h15V2.449h-15z"
              stroke="#191F19"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5.7 5.783H2.368m3.334 5H2.367m3.334 5H2.367M15.7 6.617h-4.167m2.5 3.334h-2.5M8.2 19.116V2.449"
              stroke="#191F19"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "copy-share":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 22 23"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18.333 8.533h-8.25a1.834 1.834 0 0 0-1.833 1.834v8.25c0 1.012.82 1.833 1.833 1.833h8.25c1.013 0 1.834-.82 1.834-1.834v-8.25a1.834 1.834 0 0 0-1.834-1.833"
              stroke="#B7C4B7"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4.583 14.034h-.917A1.833 1.833 0 0 1 1.833 12.2V3.95a1.833 1.833 0 0 1 1.833-1.833h8.25a1.833 1.833 0 0 1 1.834 1.834v.916"
              stroke="#B7C4B7"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "ticket-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.667 5.919c-.045-1.028-.17-1.697-.52-2.227a3.1 3.1 0 0 0-.74-.783c-.777-.576-1.874-.576-4.069-.576H6.662c-2.194 0-3.291 0-4.069.576a3.1 3.1 0 0 0-.74.783c-.35.53-.475 1.199-.52 2.227-.007.175.145.31.31.31.924 0 1.673.793 1.673 1.77 0 .979-.749 1.771-1.673 1.771-.165 0-.317.135-.31.31.045 1.029.17 1.698.52 2.227.202.305.452.57.74.783.778.576 1.875.576 4.069.576h2.676c2.195 0 3.292 0 4.07-.576.287-.213.537-.478.739-.783.35-.53.475-1.199.52-2.227z"
              stroke="#17AA5C"
              strokeLinejoin="round"
            />
            <path
              d="M8.667 8h2.666M6 10.667h5.333"
              stroke="#17AA5C"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "ticket-red-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M3.548 6.456c1.61-2.848 2.414-4.271 3.518-4.638a2.96 2.96 0 0 1 1.869 0c1.104.367 1.908 1.79 3.517 4.638 1.61 2.847 2.414 4.27 2.173 5.43a3.1 3.1 0 0 1-.935 1.654c-.862.794-2.472.794-5.69.794s-4.827 0-5.69-.794a3.1 3.1 0 0 1-.934-1.653c-.242-1.16.563-2.584 2.172-5.431"
              fill="#e83f5b"
            />
            <path
              d="M3.548 6.456c1.61-2.848 2.414-4.271 3.518-4.638a2.96 2.96 0 0 1 1.869 0c1.104.367 1.908 1.79 3.517 4.638 1.61 2.847 2.414 4.27 2.173 5.43a3.1 3.1 0 0 1-.935 1.654c-.862.794-2.472.794-5.69.794s-4.827 0-5.69-.794a3.1 3.1 0 0 1-.934-1.653c-.242-1.16.563-2.584 2.172-5.431Z"
              stroke="#e83f5b"
              strokeWidth="1.5"
            />
            <path
              d="M7.995 10.667H8"
              stroke="#e83f5b"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 8.667V6"
              stroke="#e83f5b"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "ticket-icon-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M6.631 1.833c-1.07 0-1.917 0-2.59.075-.69.077-1.258.238-1.746.6a3.6 3.6 0 0 0-.858.908c-.43.65-.557 1.44-.603 2.48-.021.499.398.833.81.833.62 0 1.172.542 1.172 1.27 0 .73-.551 1.271-1.173 1.271-.411 0-.83.335-.809.832.046 1.042.172 1.83.603 2.48.233.353.523.66.858.91.488.361 1.055.522 1.746.6.673.074 1.52.074 2.59.074H9.37c1.071 0 1.917 0 2.59-.075.691-.077 1.258-.238 1.746-.6.335-.248.626-.556.859-.908.43-.65.557-1.439.602-2.48V5.896c-.045-1.042-.172-1.83-.602-2.48a3.6 3.6 0 0 0-.859-.91c-.488-.36-1.055-.522-1.745-.599-.674-.075-1.52-.075-2.59-.075zM8 8c0 .368.298.666.667.666h2.666a.667.667 0 1 0 0-1.333H8.667A.667.667 0 0 0 8 8m-2 3.333A.667.667 0 0 1 6 10h5.333a.667.667 0 1 1 0 1.333z"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "sales-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.667 12v-1.333M8 12v-2m3.333 2V8.667M1.667 8c0-2.985 0-4.478.927-5.406.928-.927 2.42-.927 5.406-.927s4.478 0 5.406.927c.927.928.927 2.42.927 5.406s0 4.479-.927 5.406c-.928.928-2.42.928-5.406.928s-4.478 0-5.406-.928c-.927-.927-.927-2.42-.927-5.406"
              stroke="#17AA5C"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3.995 7.658c1.436.048 4.694-.17 6.547-3.11m-1.214-.355 1.25-.202c.153-.02.377.101.431.245l.331 1.092"
              stroke="#17AA5C"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "sales-icon-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8.038 1.167c1.46 0 2.608 0 3.504.12.917.124 1.646.382 2.218.954s.83 1.3.953 2.218c.12.896.12 2.043.12 3.503v.076c0 1.46 0 2.608-.12 3.504-.123.917-.381 1.646-.953 2.218s-1.3.83-2.218.953c-.896.12-2.043.12-3.504.12h-.076c-1.46 0-2.607 0-3.503-.12-.918-.123-1.646-.381-2.218-.953s-.83-1.3-.954-2.218c-.12-.896-.12-2.043-.12-3.504v-.076c0-1.46 0-2.607.12-3.503.124-.918.382-1.646.954-2.218s1.3-.83 2.218-.954c.896-.12 2.043-.12 3.503-.12zm-3.371 9a.5.5 0 0 1 .5.5V12a.5.5 0 1 1-1 0v-1.333a.5.5 0 0 1 .5-.5M8.5 10a.5.5 0 0 0-1 0v2a.5.5 0 1 0 1 0zm2.834-1.833a.5.5 0 0 1 .5.5V12a.5.5 0 1 1-1 0V8.667a.5.5 0 0 1 .5-.5m-.761-4.665a.94.94 0 0 1 .524.111c.19.109.296.267.363.415.055.121.097.27.136.405l.006.023.212.74a.5.5 0 1 1-.961.275l-.098-.341C9.266 7.27 6.882 8.167 4 8.167a.5.5 0 0 1 0-1c2.635 0 4.643-.795 5.898-2.556l-.483.08a.5.5 0 0 1-.163-.987l.845-.14.023-.004c.158-.026.317-.052.453-.058"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "question-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.667 8c0-2.985 0-4.478.927-5.406.928-.927 2.42-.927 5.406-.927s4.479 0 5.406.927c.928.928.928 2.42.928 5.406s0 4.479-.928 5.406c-.927.928-2.42.928-5.406.928s-4.478 0-5.406-.928c-.927-.927-.927-2.42-.927-5.406Z"
              stroke="#17AA5C"
            />
            <path
              d="M6.667 6a1.333 1.333 0 1 1 2.455.72C8.724 7.34 8 7.93 8 8.668V9"
              stroke="#17AA5C"
              strokeLinecap="round"
            />
            <path
              d="M7.995 11.333h.006"
              stroke="#17AA5C"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "question-icon-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8.038 1.167c1.46 0 2.608 0 3.504.12.917.124 1.646.382 2.218.954s.83 1.3.953 2.218c.12.896.12 2.043.12 3.503v.076c0 1.46 0 2.608-.12 3.504-.123.917-.381 1.646-.953 2.218s-1.3.83-2.218.953c-.896.12-2.043.12-3.504.12h-.076c-1.46 0-2.607 0-3.503-.12-.918-.123-1.646-.381-2.218-.953s-.83-1.3-.954-2.218c-.12-.896-.12-2.043-.12-3.504v-.076c0-1.46 0-2.607.12-3.503.124-.918.382-1.646.954-2.218s1.3-.83 2.218-.954c.896-.12 2.043-.12 3.503-.12zM8 5.667a.667.667 0 0 0-.666.667.667.667 0 1 1-1.334 0 2 2 0 1 1 3.683 1.08 6 6 0 0 1-.385.52l-.068.084c-.103.128-.194.241-.279.358-.21.29-.284.476-.284.624a.667.667 0 1 1-1.333 0c0-.587.288-1.064.539-1.409.106-.146.223-.291.327-.419l.06-.074a5 5 0 0 0 .302-.405A.667.667 0 0 0 8 5.667m-.003 4.667a.665.665 0 0 0-.663.666c0 .368.297.667.663.667h.006A.665.665 0 0 0 8.667 11a.665.665 0 0 0-.664-.666z"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "raffle-widget-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.667 8c0-2.985 0-4.478.927-5.406.928-.927 2.42-.927 5.406-.927s4.479 0 5.406.927c.928.928.928 2.42.928 5.406s0 4.479-.928 5.406c-.927.928-2.42.928-5.406.928s-4.478 0-5.406-.928c-.927-.927-.927-2.42-.927-5.406Z"
              stroke="#17AA5C"
            />
            <path
              d="M10.667 10.666c.41 0 .744-.34.744-.762v-.827a.77.77 0 0 1 .218-.539l.262-.269a.387.387 0 0 0 0-.539l-.262-.27a.77.77 0 0 1-.218-.538v-.827a.753.753 0 0 0-.744-.762"
              stroke="#17AA5C"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5.333 10.666a.753.753 0 0 1-.743-.762v-.827a.77.77 0 0 0-.218-.539l-.263-.269a.39.39 0 0 1 0-.539l.263-.27a.77.77 0 0 0 .218-.538v-.827c0-.42.333-.762.743-.762"
              stroke="#17AA5C"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.667 8h.006m2.655 0h.006"
              stroke="#17AA5C"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "raffle-widget-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.542 1.287c-.896-.12-2.043-.12-3.504-.12h-.076c-1.46 0-2.607 0-3.503.12-.918.124-1.646.382-2.218.954s-.83 1.3-.954 2.218c-.12.896-.12 2.043-.12 3.503v.076c0 1.46 0 2.608.12 3.504.124.917.382 1.646.954 2.218s1.3.83 2.218.953c.896.12 2.043.12 3.503.12h.076c1.46 0 2.608 0 3.504-.12.917-.123 1.646-.381 2.218-.953s.83-1.3.953-2.218c.12-.896.12-2.043.12-3.504v-.076c0-1.46 0-2.607-.12-3.503-.123-.918-.381-1.646-.953-2.218s-1.3-.83-2.218-.954m-.875 3.547a.5.5 0 0 0 0 1c.123 0 .244.105.244.262v.827c0 .33.128.65.36.888l.185.19-.185.189a1.27 1.27 0 0 0-.36.888v.827c0 .156-.12.262-.244.262a.5.5 0 0 0 0 1c.698 0 1.244-.576 1.244-1.262v-.827c0-.073.028-.141.075-.19l.263-.27a.887.887 0 0 0 0-1.236l-.263-.27a.27.27 0 0 1-.075-.19v-.826c0-.686-.546-1.262-1.244-1.262m-4.833.5a.5.5 0 0 0-.5-.5c-.699 0-1.244.576-1.244 1.262v.827a.27.27 0 0 1-.076.19l-.263.269a.89.89 0 0 0 0 1.237l.263.27a.27.27 0 0 1 .076.189v.827c0 .686.545 1.262 1.244 1.262a.5.5 0 0 0 0-1 .253.253 0 0 1-.244-.262v-.827c0-.331-.128-.65-.36-.888L4.545 8l.185-.19c.232-.237.36-.556.36-.887v-.827c0-.157.12-.262.244-.262a.5.5 0 0 0 .5-.5m.833 2a.667.667 0 0 0 0 1.333h.006a.667.667 0 0 0 0-1.333zm2.66 0a.667.667 0 0 0 0 1.333h.007a.667.667 0 1 0 0-1.333z"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "winner-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 11.333c-1.116 0-2.087.843-2.589 2.088-.239.594.105 1.245.561 1.245h4.055c.457 0 .8-.651.56-1.245-.5-1.245-1.472-2.088-2.587-2.088Z"
              stroke="#17AA5C"
              strokeLinecap="round"
            />
            <path
              d="M12.334 3.333h.801c.8 0 1.201 0 1.41.252.209.251.122.629-.052 1.384l-.26 1.133c-.392 1.703-1.825 2.97-3.566 3.231m-7.001-6h-.801c-.8 0-1.201 0-1.41.252-.209.251-.122.629.052 1.384l.26 1.133c.392 1.703 1.825 2.97 3.566 3.231"
              stroke="#17AA5C"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 11.333c2.014 0 3.71-3.108 4.22-7.34.141-1.17.212-1.755-.162-2.207-.373-.453-.976-.453-2.182-.453H6.125c-1.206 0-1.81 0-2.183.453-.373.452-.303 1.037-.162 2.208.51 4.23 2.206 7.339 4.22 7.339Z"
              stroke="#17AA5C"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    case "winner-selected":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.948 13.234c.547-1.358 1.661-2.401 3.052-2.401 1.39 0 2.505 1.043 3.052 2.4.174.433.139.89-.032 1.248-.165.346-.508.685-.993.685H5.972c-.484 0-.828-.34-.993-.685a1.56 1.56 0 0 1-.031-1.247m9.05-9.198A7 7 0 0 0 13.135 4h-.802a.667.667 0 1 1 0-1.333h.843c.365 0 .705 0 .977.038.298.041.646.143.905.454.262.317.293.68.269.982-.021.27-.106.637-.184.978l-.26 1.133c-.457 1.985-2.121 3.442-4.117 3.741a.667.667 0 0 1-.198-1.319c1.485-.222 2.688-1.299 3.015-2.721l.26-1.133c.092-.398.142-.624.155-.784m-11.995 0A7 7 0 0 1 2.865 4h.802a.667.667 0 0 0 0-1.333h-.843c-.364 0-.704 0-.977.038-.298.041-.646.143-.904.454-.263.317-.293.68-.27.982.022.27.097.595.175.936l.27 1.175c.457 1.985 2.12 3.442 4.117 3.741a.667.667 0 0 0 .197-1.319c-1.484-.222-2.687-1.299-3.014-2.721l-.26-1.133c-.093-.398-.143-.624-.155-.784"
              fill="#fff"
            />
            <path
              d="M6.085.833h3.83c.57 0 1.056 0 1.444.063.423.069.796.222 1.085.571.278.338.374.717.388 1.137.012.388-.044.859-.111 1.412-.26 2.16-.83 4.1-1.612 5.48-.767 1.355-1.825 2.337-3.109 2.337-1.283 0-2.341-.982-3.109-2.337-.781-1.38-1.351-3.32-1.611-5.48-.067-.553-.124-1.024-.111-1.412.014-.42.11-.799.388-1.137.288-.35.661-.502 1.084-.57.389-.064.875-.064 1.444-.064"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "heart-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.936 2.877c2.111-1.296 4.006-.78 5.15.08.188.141.317.238.414.303.096-.065.225-.162.413-.303 1.144-.86 3.039-1.376 5.15-.08 1.46.895 2.282 2.766 1.994 4.915-.29 2.16-1.688 4.603-4.648 6.794-1.029.762-1.783 1.32-2.91 1.32-1.126 0-1.88-.558-2.908-1.32C2.63 12.395 1.232 9.952.942 7.792c-.288-2.15.534-4.02 1.994-4.915"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "trophy-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M11.408 1.563h7.184c1.066 0 1.978 0 2.706.118.793.129 1.493.415 2.034 1.071.522.633.701 1.344.727 2.131.024.727-.083 1.61-.208 2.648-.488 4.05-1.557 7.688-3.022 10.275-1.438 2.54-3.422 4.381-5.829 4.381s-4.39-1.84-5.83-4.38C7.706 15.218 6.637 11.58 6.15 7.53c-.125-1.037-.232-1.92-.208-2.648.026-.787.205-1.498.727-2.13.541-.657 1.24-.943 2.034-1.072.728-.119 1.64-.119 2.706-.119"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M5.938 5h-.643c-.684 0-1.321 0-1.833.07-.558.078-1.21.27-1.695.853-.492.594-.55 1.275-.505 1.84.04.507.18 1.116.328 1.757l.506 2.202c.85 3.696 3.931 6.415 7.64 7.002q-.296-.441-.565-.918a19 19 0 0 1-1.045-2.183c-1.794-.878-3.141-2.494-3.594-4.462l-.488-2.124c-.172-.747-.266-1.17-.29-1.47.318-.044.83-.067 1.618-.067h.773c-.117-.97-.217-1.803-.207-2.5m14.327 13.724c3.708-.587 6.789-3.306 7.639-7.002l.488-2.124c.148-.64.306-1.328.346-1.835.044-.565-.013-1.246-.505-1.84-.485-.584-1.138-.775-1.696-.852C26.027 5 25.39 5 24.705 5h-.643c.01.697-.09 1.53-.207 2.5h.773c.788 0 1.3.023 1.617.068-.023.298-.117.722-.29 1.47l-.488 2.123c-.452 1.968-1.8 3.584-3.593 4.463-.32.789-.67 1.52-1.045 2.182q-.27.477-.564.918"
              fill={iconFillColor}
            />
            <path
              d="M12.077 21.215c-1.227.811-2.197 2.103-2.8 3.6a2.93 2.93 0 0 0 .06 2.339c.309.648.953 1.284 1.861 1.284h7.604c.908 0 1.552-.636 1.86-1.284.32-.671.387-1.529.06-2.34-.602-1.496-1.572-2.788-2.8-3.6-.884.617-1.862.974-2.922.974s-2.038-.357-2.923-.973"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );
    case "trophy-icon-two":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.639 12.407c.513-1.273 1.557-2.25 2.861-2.25s2.348.977 2.861 2.25c.164.405.13.834-.03 1.17-.154.324-.476.642-.93.642H5.599c-.454 0-.776-.318-.93-.642a1.46 1.46 0 0 1-.03-1.17m8.484-8.623a7 7 0 0 0-.809-.034h-.751a.625.625 0 1 1 0-1.25h.79c.341 0 .66 0 .916.035.279.04.605.135.848.427.246.296.274.637.252.92-.02.253-.1.597-.173.917l-.244 1.062c-.428 1.86-1.988 3.227-3.86 3.507a.625.625 0 1 1-.185-1.236c1.392-.209 2.52-1.218 2.827-2.551l.244-1.062c.086-.374.133-.586.145-.735m-11.246 0c.16-.022.415-.034.809-.034h.751a.625.625 0 1 0 0-1.25h-.79c-.341 0-.66 0-.916.035-.279.04-.605.135-.847.427-.247.296-.275.637-.253.92.02.253.09.558.164.878l.253 1.1c.428 1.862 1.988 3.228 3.86 3.508a.625.625 0 0 0 .185-1.236C3.7 7.923 2.573 6.914 2.266 5.58l-.244-1.062c-.086-.374-.133-.586-.145-.735"
              fill="#fff"
            />
            <path
              d="M5.704.781h3.592c.533 0 .99 0 1.353.06.397.064.746.207 1.017.535.261.317.35.672.364 1.066.011.363-.042.805-.104 1.324-.244 2.024-.779 3.844-1.511 5.137-.72 1.27-1.712 2.19-2.915 2.19s-2.195-.92-2.915-2.19C3.853 7.61 3.318 5.79 3.075 3.766c-.063-.52-.116-.96-.105-1.324.013-.394.103-.75.364-1.066.27-.328.62-.471 1.017-.536.364-.059.82-.059 1.353-.059"
              fill="#fff"
            />
          </svg>
        </div>
      );
    case "pdf-stroke-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.875 7.375c0-.51 0-.98-.095-1.21s-.276-.41-.637-.772l-2.96-2.96c-.312-.312-.468-.468-.661-.56a1 1 0 0 0-.124-.052c-.202-.071-.422-.071-.863-.071-2.028 0-3.042 0-3.73.554a2.5 2.5 0 0 0-.376.377c-.554.687-.554 1.7-.554 3.729v2.84c0 2.357 0 3.536.732 4.268s1.911.732 4.268.732h5M7.5 2.063v.312c0 1.768 0 2.652.55 3.2.548.55 1.432.55 3.2.55h.313"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13.125 9.25h-1.25a.625.625 0 0 0-.625.625v.938m0 0v1.562m0-1.562h1.563m-8.438 1.562v-1.25m0 0V9.25h.938a.938.938 0 0 1 0 1.875zM7.813 9.25h.803c.592 0 1.072.466 1.072 1.042v1.041c0 .576-.48 1.042-1.072 1.042h-.803z"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "delete-cross-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill={iconFillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m12.188 3.438-.252 4.066M2.813 3.438l.377 6.265c.097 1.605.146 2.407.547 2.984.198.285.454.526.75.707.42.256.939.333 1.763.356"
              stroke="#e83f5b"
              strokeLinecap="round"
            />
            <path
              d="M12.5 9.375 8.125 13.75m4.375 0L8.125 9.375"
              stroke="#e83f5b"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M1.875 3.438h11.25m-3.09 0-.427-.88c-.283-.585-.425-.878-.67-1.06a1.3 1.3 0 0 0-.171-.108c-.27-.14-.596-.14-1.245-.14-.667 0-1 0-1.275.146q-.09.05-.174.112c-.247.19-.385.493-.661 1.099l-.379.83"
              stroke="#e83f5b"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "delete-white-cross-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.455.909c.4.036.776.158 1.1.399.238.178.404.396.546.632.131.22.264.492.414.802l.302.623h3.058a.708.708 0 1 1 0 1.417H2.125a.708.708 0 1 1 0-1.417H5.25l.252-.552c.146-.322.275-.604.405-.831.14-.245.304-.471.546-.657.327-.25.711-.378 1.12-.415.308-.028.62-.024.928-.024.362 0 .687-.001.955.023m-2.65 2.456h3.438a10 10 0 0 0-.357-.696.65.65 0 0 0-.558-.349 10 10 0 0 0-.803-.017c-.39 0-.636 0-.824.018a.65.65 0 0 0-.565.363 9 9 0 0 0-.33.681m8.569 6.582a.71.71 0 0 1 0 1.001l-1.979 1.979 1.979 1.978a.708.708 0 0 1-1.002 1.002l-1.979-1.979-1.978 1.978a.708.708 0 0 1-1.002-1.001l1.979-1.978-1.979-1.978a.708.708 0 0 1 1.002-1.002l1.978 1.978 1.979-1.978a.71.71 0 0 1 1.002 0"
              fill="#fff"
            />
            <path
              d="M6.312 16.06c-.58-.056-1.067-.172-1.502-.438a3.4 3.4 0 0 1-1.01-.95c-.292-.42-.437-.899-.527-1.474-.089-.561-.131-1.264-.184-2.149L2.67 4.115c-.021-.352-.032-.528.074-.64.105-.11.282-.11.637-.11H13.62c.355 0 .532 0 .638.11.105.112.094.289.072.641l-.272 4.406c-.01.166-.015.25-.046.312-.03.063-.117.14-.29.296l-.07.065-.73.727c-.238.236-.356.354-.504.354-.147 0-.266-.118-.503-.354l-.73-.726a1.787 1.787 0 0 0-2.518 0 1.764 1.764 0 0 0 0 2.504l.73.726c.237.236.356.354.356.5s-.12.265-.357.502l-.73.725A1.76 1.76 0 0 0 8.17 15.7c.035.21.053.314.01.364s-.136.05-.322.05a18 18 0 0 1-1.545-.054"
              fill="#fff"
            />
          </svg>
        </div>
      );

    case "info-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill={iconFillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.5 12c0-4.478 0-6.718 1.391-8.109S7.521 2.5 12 2.5c4.478 0 6.718 0 8.109 1.391S21.5 7.521 21.5 12c0 4.478 0 6.718-1.391 8.109S16.479 21.5 12 21.5c-4.478 0-6.718 0-8.109-1.391S2.5 16.479 2.5 12Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
            />
            <path
              d="M12.242 17v-5c0-.471 0-.707-.146-.854-.147-.146-.382-.146-.854-.146"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.992 8h.01"
              stroke={iconStrokeColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "info-icon-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill={iconFillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.5 12c0-4.478 0-6.718 1.391-8.109S7.521 2.5 12 2.5c4.478 0 6.718 0 8.109 1.391S21.5 7.521 21.5 12c0 4.478 0 6.718-1.391 8.109S16.479 21.5 12 21.5c-4.478 0-6.718 0-8.109-1.391S2.5 16.479 2.5 12Z"
              stroke={"#17AA5C33"}
              strokeWidth="1.5"
            />
            <path
              d="M12.242 17v-5c0-.471 0-.707-.146-.854-.147-.146-.382-.146-.854-.146"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.992 8h.01"
              stroke={iconStrokeColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "pdf-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.586.886C7.289.78 6.973.78 6.617.78c-.953 0-1.833 0-2.445.072-.633.074-1.175.233-1.635.605a3 3 0 0 0-.458.46c-.37.462-.527 1.007-.601 1.644-.072.614-.072 1.387-.072 2.346v2.858c0 1.114 0 2.012.095 2.718.098.733.307 1.35.795 1.84s1.102.701 1.831.8c.702.095 1.684.095 2.792.095s2.001 0 2.704-.095c.73-.099 1.343-.31 1.83-.8q.097-.096.179-.199H4.375c-.69 0-1.25-.56-1.25-1.25V8.75c0-.69.56-1.25 1.25-1.25h7.969v-.905c0-.415 0-.783-.14-1.123s-.398-.6-.69-.892l-2.99-3.005c-.251-.253-.474-.478-.758-.614a2 2 0 0 0-.18-.075m3.008 4.498c.387.388.453.47.488.556-.855 0-1.26 0-1.802-.073-.562-.076-1.036-.238-1.412-.614-.377-.376-.538-.85-.614-1.412-.073-.541-.073-.946-.073-1.797v-.005c.114.034.202.117.535.452zM4.375 8.281a.47.47 0 0 0-.469.469v3.125a.469.469 0 1 0 .938 0v-.781h.468a1.406 1.406 0 1 0 0-2.813zm.938 1.875h-.47V9.22h.47a.469.469 0 0 1 0 .937m2.5-1.875a.47.47 0 0 0-.47.469v3.125c0 .259.21.469.47.469h.803c.838 0 1.54-.664 1.54-1.51V9.791c0-.847-.702-1.51-1.54-1.51zm.468 3.125V9.22h.335c.345 0 .603.269.603.573v1.041a.59.59 0 0 1-.603.573zm3.594-3.125c-.604 0-1.094.49-1.094 1.094v2.5a.469.469 0 1 0 .938 0v-1.094h1.094a.469.469 0 1 0 0-.937h-1.094v-.469c0-.086.07-.156.156-.156h1.25a.469.469 0 1 0 0-.938z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "qr-stroke-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.125 4.25c0-1.002 0-1.503.311-1.814s.812-.311 1.814-.311 1.503 0 1.814.311.311.812.311 1.814 0 1.503-.311 1.814-.812.311-1.814.311-1.503 0-1.814-.311-.311-.812-.311-1.814Zm0 8.5c0-1.002 0-1.503.311-1.814s.812-.311 1.814-.311 1.503 0 1.814.311.311.812.311 1.814 0 1.503-.311 1.814-.812.311-1.814.311-1.503 0-1.814-.311-.311-.812-.311-1.814Z"
              stroke="#505d50"
            />
            <path
              d="M2.125 8.5h4.25M8.5 2.125v3.542"
              stroke="#505d50"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10.625 4.25c0-1.002 0-1.503.311-1.814s.812-.311 1.814-.311 1.503 0 1.814.311.311.812.311 1.814 0 1.503-.311 1.814-.812.311-1.814.311-1.503 0-1.814-.311-.311-.812-.311-1.814Z"
              stroke="#505d50"
            />
            <path
              d="M14.875 8.5h-4.25c-1.002 0-1.503 0-1.814.311s-.311.812-.311 1.814m0 1.961v1.962m2.125-3.923v1.063c0 1.024.555 1.062 1.417 1.062.39 0 .708.317.708.708m-1.417 1.417h-.708m2.125-4.25c1.002 0 1.503 0 1.814.312.311.311.311.813.311 1.816s0 1.505-.311 1.816c-.227.228-.556.29-1.106.306"
              stroke="#505d50"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "circle-tick-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.667 8A6.667 6.667 0 1 0 1.334 8a6.667 6.667 0 0 0 13.333 0Z"
              stroke="#17aa5c"
            />
            <path
              d="M5.334 8.333 7.001 10l3.666-4"
              stroke="#17aa5c"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "circle-close-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.667 8A6.667 6.667 0 1 0 1.334 8a6.667 6.667 0 0 0 13.333 0M10 10 6 6m0 4 4-4"
              stroke="#e83f5b"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "mail-send-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.583 8.854c0-.348-.003-1.05-.01-1.4-.047-2.171-.07-3.257-.871-4.061-.802-.805-1.917-.833-4.147-.889a82 82 0 0 0-4.11 0c-2.23.056-3.345.084-4.146.889-.802.804-.825 1.89-.871 4.061a49 49 0 0 0 0 2.09c.046 2.172.07 3.258.87 4.062.802.804 1.917.832 4.147.888q.853.022 1.7.025"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="m1.417 4.25 4.896 2.78c1.79 1.016 2.585 1.016 4.374 0l4.896-2.78"
              stroke={iconStrokeColor}
              strokeLinejoin="round"
            />
            <path
              d="M15.583 12.396H9.917m5.666 0c0-.496-1.412-1.423-1.77-1.771m1.77 1.77c0 .497-1.412 1.424-1.77 1.772"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "calendar-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.75 1.416v1.417m-8.5-1.417v1.417"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7.083 12.042V9.455c0-.136-.097-.246-.216-.246h-.492m3.28 2.833.959-2.586c.045-.12-.05-.247-.187-.247H9.208"
              stroke={iconStrokeColor}
              strokeLinecap="round"
            />
            <path
              d="M1.77 8.672c0-3.086 0-4.63.888-5.588.887-.959 2.314-.959 5.169-.959h1.346c2.855 0 4.282 0 5.17.959.886.959.886 2.502.886 5.588v.364c0 3.087 0 4.63-.887 5.589-.887.958-2.314.958-5.17.958H7.828c-2.855 0-4.282 0-5.17-.959-.886-.958-.886-2.501-.886-5.588zm2.48-3.006h8.5"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "mail-send-01-fill":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M9.193 2.787c1.956-.05 3.409-.05 5.364 0l.075.002c1.51.038 2.751.069 3.752.243q.555.094 1.05.266a1 1 0 0 1 .25.096 4.3 4.3 0 0 1 1.406.938c.75.752 1.108 1.628 1.29 2.673.17.982.196 2.193.227 3.66l.002.075c.013.613.018 1.05.015 1.527a.99.99 0 0 1-1.014.978 1.01 1.01 0 0 1-.984-1.021c.002-.447-.003-.86-.015-1.442-.016-.75-.03-1.383-.056-1.93-.02-.406-.03-.608-.176-.69-.147-.08-.328.022-.689.227l-4.235 2.4c-1.3.737-2.399 1.214-3.58 1.214s-2.28-.477-3.58-1.214l-4.236-2.4c-.36-.205-.541-.307-.688-.226s-.156.284-.176.69a77 77 0 0 0-.056 1.93c-.02.969-.02 1.47 0 2.44.033 1.56.059 2.62.2 3.435.134.768.356 1.224.737 1.606.377.378.84.605 1.633.743.838.145 1.931.175 3.534.216.581.014 1.117.024 1.634.03.551.006.998.453.998 1.004a.99.99 0 0 1-.998.993c-.534-.006-1.085-.016-1.684-.031l-.075-.002c-1.51-.038-2.751-.07-3.752-.243-1.063-.185-1.952-.545-2.706-1.3-.75-.752-1.108-1.628-1.29-2.674-.17-.982-.196-2.193-.227-3.659l-.002-.075a50 50 0 0 1 0-2.527l.002-.075c.03-1.466.057-2.677.227-3.659.182-1.045.54-1.921 1.29-2.673.754-.755 1.643-1.115 2.706-1.3 1-.174 2.243-.205 3.752-.243z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M13.875 18.506a1 1 0 0 1 0-2h4.5v-.594c0-.176 0-.392.022-.568v-.003c.016-.127.088-.703.653-.977.567-.275 1.067.027 1.176.092l.004.002c.153.093.323.227.464.337l.03.024c.376.294.86.676 1.251 1.057.195.19.397.407.556.638.14.205.344.555.344.986s-.203.78-.344.986c-.16.231-.36.448-.556.638-.39.38-.875.763-1.25 1.057l-.03.024c-.142.11-.312.244-.465.337l-.004.002c-.109.065-.609.367-1.176.092-.565-.274-.637-.85-.653-.976v-.004c-.022-.176-.022-.392-.022-.568v-.582z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "idea-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 25 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="m15.066 20.724.116-.603H9.825l.115.603c.126.659.19.988.331 1.249.219.402.573.706.994.85.273.094.595.094 1.238.094.644 0 .966 0 1.238-.094.422-.145.776-.448.995-.85.141-.26.204-.59.33-1.25M12.502 5.729c-3.74 0-6.77 3.127-6.77 6.985 0 1.679 1.04 3.952 2.603 6.081l.929-.927h6.71l.695.927c1.562-2.129 2.604-4.366 2.604-6.081 0-3.858-3.031-6.985-6.77-6.985"
              fill={iconFillColor}
            />
            <path
              d="M15.124 20.109c1.053-.34 1.475-1.304 1.594-2.273.035-.29-.203-.53-.495-.53h-7.39a.503.503 0 0 0-.508.556c.116.968.41 1.674 1.525 2.247m5.274 0H9.85m5.274 0c-.126 2.026-.711 2.828-2.615 2.806-2.035.038-2.503-.954-2.66-2.806"
              stroke={iconFillColor}
              strokeWidth="1.563"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.345 15.624a7.15 7.15 0 0 1-.614-2.91c0-3.858 3.032-6.985 6.771-6.985 3.74 0 6.77 3.127 6.77 6.985a7.1 7.1 0 0 1-.613 2.91"
              stroke={iconFillColor}
              strokeWidth="1.563"
              strokeLinecap="round"
            />
            <path
              d="M12.502 2.084v1.042M22.919 12.5h-1.042m-18.75 0H2.085m17.782-7.365-.737.736m-13.256 0-.737-.736"
              stroke={iconFillColor}
              strokeWidth={iconStrokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "arrow-left-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m15 6-6 6 6 6"
              stroke={iconStrokeColor}
              strokeWidth={iconStrokeWidth}
              strokeMiterlimit="16"
            />
          </svg>
        </div>
      );

    case "arrow-right-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m9 18 6-6-6-6"
              stroke={iconStrokeColor}
              strokeWidth={iconStrokeWidth}
              strokeMiterlimit="16"
            />
          </svg>
        </div>
      );

    case "calendar-love":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.123 6.893c.547.332.832 1.01.732 1.752-.102.75-.587 1.563-1.56 2.276l-.04.029c-.313.23-.58.425-1.005.425-.426 0-.693-.196-1.006-.425l-.04-.03c-.972-.712-1.457-1.526-1.559-2.275-.1-.743.184-1.42.731-1.752.587-.356 1.313-.373 1.874.043.56-.416 1.286-.399 1.873-.043M3.5 1a.5.5 0 0 0-1 0v.224q.285-.089.608-.134a7 7 0 0 1 .392-.044zm6 .224a4 4 0 0 0-.608-.134 7 7 0 0 0-.392-.044V1a.5.5 0 1 1 1 0z"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M6.514 1H5.486c-.975 0-1.76 0-2.378.09-.645.094-1.18.294-1.599.747-.414.448-.593 1.01-.677 1.687C.75 4.184.75 5.027.75 6.087v.326c0 1.06 0 1.903.082 2.563.084.678.263 1.239.677 1.687.4.431.903.634 1.51.733.587.097 1.325.103 2.23.104a.5.5 0 0 0 .001-1c-.927 0-1.578-.01-2.07-.09-.473-.078-.74-.213-.937-.426-.212-.23-.346-.551-.419-1.132-.073-.591-.074-1.371-.074-2.474v-.256q-.001-.636.004-1.138c.003-.227.005-.34.078-.412s.188-.072.417-.072H9.75c.23 0 .344 0 .417.072s.075.185.078.412q.004.352.004.766a.5.5 0 0 0 1 0c-.001-.958-.01-1.73-.098-2.344-.09-.625-.271-1.147-.661-1.569-.42-.453-.954-.653-1.599-.747C8.274 1 7.49 1 6.514 1"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "edit-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.748 21.75a1 1 0 0 1 1-1h8a1 1 0 1 1 0 2h-8a1 1 0 0 1-1-1"
              fill={iconFillColor}
            />
            <path
              d="M19.053 1.737a3.86 3.86 0 0 0-3.85.057c-.377.224-.724.557-1.161 1.021-.186.197-.28.296-.277.418.002.121.098.218.292.412l6.391 6.391c.198.198.297.297.42.297.125 0 .223-.097.419-.291.42-.418.726-.756.933-1.12a4.04 4.04 0 0 0 .056-3.893c-.27-.508-.725-.973-1.406-1.668l-.184-.188c-.678-.693-1.134-1.159-1.633-1.436"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M18.984 12.263c.207-.2.31-.3.312-.425 0-.126-.1-.228-.304-.431l-6.258-6.258c-.208-.208-.312-.312-.44-.31-.127.003-.227.111-.426.327l-7.725 8.37c-1.12 1.214-1.807 1.957-2.209 2.882-.401.923-.48 1.939-.61 3.6v.003c0 .003-.085 1.093-.072 1.33.015.267.079.592.327.874.25.284.567.386.834.43.232.04 1.276.066 1.278.066 1.897.05 3.07.081 4.148-.34 1.077-.42 1.928-1.24 3.31-2.571z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "approve-btn":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="73"
            height="18"
            viewBox="0 0 73 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 9a9 9 0 0 1 9-9h55a9 9 0 1 1 0 18H9a9 9 0 0 1-9-9"
              fill={"#17AA5C"}
              fillOpacity=".1"
            />
            <path
              opacity=".4"
              d="M12.402 4.751c.174-.132.364-.23.598-.23s.424.098.598.23c.162.124.341.303.55.513l.015.014c.215.215.402.3.69.3l.134-.003c.13-.004.3-.009.449.004.217.018.49.076.697.282.209.208.269.48.288.7.012.15.008.32.004.452l-.003.133c0 .188.021.293.057.376.038.085.103.175.242.314l.015.015c.21.21.389.389.512.551.133.173.231.364.231.598s-.098.424-.23.597a6 6 0 0 1-.513.552l-.015.014c-.139.14-.204.23-.242.314-.036.083-.057.188-.057.376l.003.133a4 4 0 0 1-.004.453c-.02.219-.08.492-.288.7-.208.205-.48.264-.697.282a4 4 0 0 1-.45.004l-.133-.003a.9.9 0 0 0-.368.052c-.082.034-.168.094-.3.224l-.107.114c-.095.102-.22.236-.336.338-.177.154-.43.329-.742.329s-.565-.175-.742-.33a5 5 0 0 1-.336-.337l-.108-.113c-.13-.131-.218-.191-.299-.225s-.184-.052-.368-.052l-.134.003c-.131.003-.3.008-.449-.004-.217-.018-.49-.077-.697-.283-.209-.207-.269-.48-.288-.7a4 4 0 0 1-.004-.452l.003-.133c0-.188-.021-.293-.058-.376-.037-.085-.102-.175-.241-.314l-.015-.014c-.21-.21-.389-.39-.513-.552-.132-.173-.23-.364-.23-.597 0-.234.098-.425.23-.598a6 6 0 0 1 .513-.551l.015-.015c.214-.214.299-.401.299-.69l-.003-.133a4 4 0 0 1 .004-.449c.018-.217.076-.49.282-.697.208-.21.481-.27.7-.288.15-.013.32-.008.452-.004l.134.002c.288 0 .475-.084.69-.299l.014-.014a6 6 0 0 1 .551-.513"
              fill={"#17AA5C"}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M14.518 7.64c.176.148.199.41.051.587l-1.75 2.083a.417.417 0 0 1-.597.043l-.75-.67a.417.417 0 0 1 .555-.621l.43.383 1.474-1.754c.148-.177.41-.2.587-.051"
              fill={"#17AA5C"}
            />
            <path
              d="M26.92 10.78h-3.312L22.72 13h-.924l3.012-7.2h.936l3.012 7.2h-.936zM25.3 6.652h-.06c-.288.78-.672 1.776-1.008 2.604l-.324.792h2.712l-.312-.792A76 76 0 0 1 25.3 6.652m9.803 3.552c0 1.812-.888 2.94-2.364 2.928-1.332.012-1.992-.744-2.196-1.848h-.012v3.384h-.828V7.42h.828v1.692h.024c.228-1.092.9-1.824 2.148-1.824 1.572 0 2.4 1.128 2.4 2.916m-4.572-.036v.072c0 1.296.756 2.148 1.92 2.148 1.2 0 1.824-.804 1.824-2.184 0-1.392-.588-2.16-1.824-2.16-1.164 0-1.92.768-1.92 2.124m11.312.036c0 1.812-.888 2.94-2.364 2.928-1.332.012-1.992-.744-2.196-1.848h-.012v3.384h-.828V7.42h.828v1.692h.024c.228-1.092.9-1.824 2.148-1.824 1.572 0 2.4 1.128 2.4 2.916m-4.572-.036v.072c0 1.296.756 2.148 1.92 2.148 1.2 0 1.824-.804 1.824-2.184 0-1.392-.588-2.16-1.824-2.16-1.164 0-1.92.768-1.92 2.124m6.741-2.748v1.62h.024c.204-1.14.768-1.62 1.692-1.62h.384v.9h-.456c-1.116 0-1.644.456-1.644 1.62V13h-.828V7.42zm5.49 5.712c-1.764 0-2.808-1.128-2.808-2.94s1.164-2.904 2.808-2.904 2.808 1.092 2.808 2.904-1.044 2.94-2.808 2.94m0-5.076c-1.236 0-1.98.816-1.98 2.124s.708 2.184 1.968 2.184c1.284 0 1.992-.876 1.992-2.184s-.744-2.124-1.98-2.124m8.859-.636L56.045 13h-.912l-2.376-5.58h.9l.864 2.124c.348.876.756 1.884 1.044 2.664h.036c.3-.78.708-1.788 1.044-2.664l.84-2.124zm3.263 5.712c-1.728 0-2.832-1.092-2.832-2.904 0-1.836 1.164-2.94 2.808-2.94 1.632 0 2.556 1.044 2.556 2.592 0 .144-.012.36-.024.588H59.62c.096 1.212.804 1.92 2.004 1.92 1.104 0 1.548-.576 1.752-1.296l.744.216c-.288 1.14-1.116 1.824-2.496 1.824m-1.98-3.348h3.732c-.06-1.116-.648-1.764-1.8-1.764-1.092 0-1.8.6-1.932 1.764"
              fill={"#17AA5C"}
            />
          </svg>
        </div>
      );

    case "reject-btn":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="63"
            height="18"
            viewBox="0 0 63 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 9a9 9 0 0 1 9-9h45a9 9 0 1 1 0 18H9a9 9 0 0 1-9-9"
              fill={"#e83f5b"}
              fillOpacity=".2"
            />
            <path
              opacity=".4"
              d="M13 4.52a4.48 4.48 0 1 1 0 8.959 4.48 4.48 0 0 1 0-8.958"
              fill={"#e83f5b"}
            />
            <path
              d="M13.987 7.426a.416.416 0 0 1 .586.586l-.028.032-.956.956.955.955.03.032a.417.417 0 0 1-.587.586l-.032-.029L13 9.59l-.955.955a.417.417 0 0 1-.59-.589L12.412 9l-.955-.956-.029-.032a.416.416 0 0 1 .586-.586l.032.029.955.955.956-.955zM25 9.868h-1.572V13h-.864V5.8h2.904c1.68 0 2.388.828 2.388 2.028 0 1.116-.672 1.848-1.908 2.004l2.364 3.144V13h-1.056zm.408-3.288h-1.98v2.508h1.956c1.008 0 1.608-.444 1.608-1.248 0-.768-.396-1.26-1.584-1.26m6.275 6.552c-1.728 0-2.832-1.092-2.832-2.904 0-1.836 1.164-2.94 2.808-2.94 1.632 0 2.556 1.044 2.556 2.592 0 .144-.012.36-.024.588h-4.512c.096 1.212.804 1.92 2.004 1.92 1.104 0 1.548-.576 1.752-1.296l.744.216c-.288 1.14-1.116 1.824-2.496 1.824m-1.98-3.348h3.732c-.06-1.116-.648-1.764-1.8-1.764-1.092 0-1.8.6-1.932 1.764m6.826-2.352v5.604c0 1.044-.468 1.752-1.428 1.752-.204 0-.312-.024-.408-.036l.096-.72c.096.012.192.024.288.024.444 0 .624-.396.624-.936V7.432zm.096-1.788v.816h-1.02v-.816zm4.215 7.488c-1.728 0-2.832-1.092-2.832-2.904 0-1.836 1.164-2.94 2.808-2.94 1.632 0 2.556 1.044 2.556 2.592 0 .144-.012.36-.024.588h-4.512c.096 1.212.804 1.92 2.004 1.92 1.104 0 1.548-.576 1.752-1.296l.744.216c-.288 1.14-1.116 1.824-2.496 1.824m-1.98-3.348h3.732c-.06-1.116-.648-1.764-1.8-1.764-1.092 0-1.8.6-1.932 1.764m10.962-.336-.792.156c-.228-.972-.768-1.548-1.86-1.548-1.164 0-1.98.732-1.98 2.16 0 1.344.78 2.148 2.016 2.148 1.248 0 1.608-.72 1.848-1.608l.792.18c-.276 1.38-1.08 2.196-2.616 2.196-1.74 0-2.88-1.092-2.88-2.928 0-1.824 1.212-2.916 2.832-2.916 1.572 0 2.4.804 2.64 2.16m.855-1.296V7.42h.9V5.824h.828V7.42h1.884v.732h-1.884v3.144c0 .684.264 1.044.936 1.044.324 0 .564-.048.888-.144l.12.756c-.384.108-.684.18-1.152.18-1.116 0-1.62-.72-1.62-1.764V8.152z"
              fill={"#e83f5b"}
            />
          </svg>
        </div>
      );

    case "delete-04":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8.342.802c.353.031.685.14.97.352.211.157.357.35.483.558.116.193.232.434.365.707l.266.55h2.699a.625.625 0 1 1 0 1.25H1.875a.625.625 0 1 1 0-1.25h2.756l.222-.488c.13-.283.243-.532.357-.733.124-.215.27-.415.483-.579.288-.221.627-.334.988-.366.272-.025.546-.022.819-.021.32 0 .606-.001.842.02M6.005 2.969h3.032a9 9 0 0 0-.314-.614.58.58 0 0 0-.492-.308 9 9 0 0 0-.71-.015c-.344 0-.56 0-.726.015a.57.57 0 0 0-.499.32 8 8 0 0 0-.291.602m7.562 5.808a.625.625 0 0 1 0 .884l-1.746 1.745 1.746 1.746a.625.625 0 1 1-.884.884l-1.746-1.746-1.745 1.745a.625.625 0 1 1-.884-.883l1.745-1.746-1.745-1.745a.625.625 0 0 1 .884-.884l1.745 1.745 1.746-1.745a.625.625 0 0 1 .884 0"
              fill={iconFillColor}
            />
            <path
              d="M5.57 14.17c-.512-.048-.942-.15-1.326-.386a3 3 0 0 1-.89-.838c-.258-.37-.387-.793-.466-1.3-.078-.496-.116-1.116-.163-1.897l-.369-6.118c-.019-.31-.028-.466.065-.564s.25-.098.562-.098h9.033c.314 0 .47 0 .563.098.093.099.084.254.065.565l-.24 3.888c-.01.147-.014.22-.041.275s-.104.124-.257.261l-.06.058-.645.64c-.21.209-.315.313-.445.313s-.235-.104-.444-.312l-.644-.64a1.577 1.577 0 0 0-2.222 0 1.557 1.557 0 0 0 0 2.209l.644.64c.21.209.314.313.314.442 0 .13-.104.234-.314.442l-.644.64c-.373.372-.52.884-.438 1.366.031.184.047.276.009.32-.038.045-.12.045-.284.044a15 15 0 0 1-1.364-.047"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "document-validation":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.042.886a4.073 4.073 0 1 0 0 8.146 4.073 4.073 0 0 0 0-8.146m1.594 3.511a.531.531 0 0 0-.355-1.001c-.341.12-.659.347-.927.582-.274.24-.527.517-.741.773q-.157.187-.285.358a1.5 1.5 0 0 0-.187-.15l-.004-.002a.85.85 0 0 0-.512-.175.531.531 0 0 0-.082 1.056l.009.006c.04.026.16.124.306.415a.531.531 0 0 0 .924.047c.115-.163.455-.644.647-.874.192-.231.407-.463.626-.655.224-.196.422-.324.58-.38"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8.912.886a5.135 5.135 0 0 0 5.785 8.468v.605c0 1.3 0 2.333-.114 3.142-.12.836-.37 1.51-.93 2.039-.556.525-1.257.756-2.128.867-.85.108-1.939.108-3.32.108h-.827c-1.382 0-2.47 0-3.32-.108-.87-.11-1.572-.342-2.128-.867-.56-.529-.81-1.203-.93-2.04-.115-.807-.115-1.84-.115-3.14V7.042c0-1.3 0-2.333.115-3.142.12-.836.37-1.51.93-2.04.556-.524 1.257-.756 2.128-.866.85-.108 1.938-.108 3.32-.108zM3.542 9.21c0-.392.317-.709.708-.709h2.202a.708.708 0 1 1 0 1.417H4.25a.71.71 0 0 1-.708-.708m.708 2.125a.708.708 0 1 0 0 1.416h5.666a.708.708 0 1 0 0-1.416z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "information-square-stroke":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.5 12c0-4.478 0-6.718 1.391-8.109S7.521 2.5 12 2.5c4.478 0 6.718 0 8.109 1.391S21.5 7.521 21.5 12c0 4.478 0 6.718-1.391 8.109S16.479 21.5 12 21.5c-4.478 0-6.718 0-8.109-1.391S2.5 16.479 2.5 12Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
            />
            <path
              d="M12.242 17v-5c0-.471 0-.707-.146-.854-.147-.146-.382-.146-.854-.146"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.992 8h.01"
              stroke={iconStrokeColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "checkmark-badge-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M44.024 7.516C45.756 6.193 47.662 5.209 50 5.209s4.243.984 5.977 2.307c1.624 1.238 3.414 3.03 5.51 5.125l.147.147c2.144 2.144 4.013 2.989 6.9 2.989.36 0 .817-.013 1.334-.028 1.311-.037 3.007-.085 4.489.04 2.173.184 4.895.767 6.971 2.826 2.092 2.075 2.69 4.808 2.88 6.995.128 1.495.08 3.203.043 4.524-.014.515-.027.972-.027 1.334 0 1.878.209 2.927.57 3.756.372.85 1.028 1.752 2.419 3.143l.147.147c2.096 2.095 3.886 3.886 5.125 5.51 1.323 1.733 2.307 3.638 2.307 5.977 0 2.338-.984 4.243-2.307 5.976-1.239 1.625-3.03 3.416-5.126 5.512l-.147.146c-1.39 1.39-2.046 2.291-2.417 3.142-.362.83-.571 1.878-.571 3.757 0 .36.013.817.027 1.332.037 1.32.085 3.03-.044 4.526-.189 2.187-.787 4.92-2.88 6.995-2.075 2.058-4.797 2.642-6.97 2.825-1.482.125-3.178.077-4.49.04a52 52 0 0 0-1.334-.028c-1.838 0-2.872.185-3.685.52-.812.336-1.682.937-2.99 2.245-.28.28-.649.675-1.074 1.13-.958 1.028-2.203 2.363-3.367 3.38-1.766 1.543-4.298 3.293-7.417 3.293s-5.651-1.75-7.416-3.293c-1.164-1.017-2.41-2.352-3.368-3.38-.425-.455-.794-.85-1.073-1.13-1.31-1.308-2.178-1.909-2.991-2.244s-1.846-.52-3.685-.52c-.36 0-.818.012-1.334.027-1.312.037-3.008.085-4.49-.04-2.172-.183-4.895-.767-6.97-2.826-2.092-2.074-2.69-4.807-2.88-6.994-.13-1.495-.081-3.204-.044-4.525.014-.516.027-.972.027-1.333 0-1.879-.208-2.928-.57-3.757-.372-.85-1.028-1.752-2.418-3.142l-.146-.146c-2.096-2.096-3.888-3.887-5.127-5.512-1.323-1.733-2.306-3.638-2.306-5.976s.983-4.244 2.306-5.977c1.239-1.624 3.03-3.415 5.126-5.51l.147-.147c2.144-2.145 2.988-4.014 2.988-6.9 0-.36-.013-.817-.027-1.334-.037-1.311-.085-3.008.04-4.49.183-2.172.767-4.894 2.826-6.97 2.074-2.092 4.807-2.69 6.994-2.88 1.495-.129 3.204-.08 4.525-.044a50 50 0 0 0 1.333.028c2.885 0 4.755-.844 6.9-2.989l.147-.147c2.095-2.096 3.886-3.887 5.51-5.125"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M65.18 36.392a4.167 4.167 0 0 1 .51 5.87l-17.5 20.834a4.17 4.17 0 0 1-5.965.428l-7.5-6.696a4.166 4.166 0 1 1 5.55-6.217l4.297 3.837L59.31 36.903a4.167 4.167 0 0 1 5.87-.51"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "disable-edit":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g opacity=".2" stroke="#455245" strokeLinejoin="round">
              <path d="m11.634 3.262.702-.701a1.488 1.488 0 0 1 2.103 2.103l-.7.702m-2.105-2.104L6.917 7.979a2.8 2.8 0 0 0-.737 1.303l-.513 2.051 2.051-.513a2.8 2.8 0 0 0 1.303-.737l4.717-4.717m-2.104-2.104 2.104 2.104" />
              <path
                d="M13.458 9.562c0 2.329 0 3.493-.643 4.277q-.178.215-.393.392c-.783.643-1.948.643-4.276.643h-.354c-2.672 0-4.007 0-4.837-.83s-.83-2.165-.83-4.836v-.354c0-2.33 0-3.493.643-4.277q.178-.216.393-.393c.784-.643 1.948-.643 4.277-.643"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      );
    case "activated-green-tick":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M13.207 2.254c.52-.396 1.092-.691 1.793-.691s1.273.295 1.793.691c.487.372 1.024.91 1.653 1.538l.044.044c.643.644 1.204.897 2.07.897.108 0 .245-.004.4-.008.394-.012.902-.026 1.347.012.652.055 1.469.23 2.091.847.628.623.807 1.443.864 2.099.039.448.024.96.013 1.357-.004.155-.008.292-.008.4 0 .564.063.878.171 1.127.112.255.309.526.726.943l.044.044c.629.629 1.166 1.166 1.538 1.653.396.52.692 1.092.692 1.793s-.296 1.273-.692 1.793c-.372.487-.91 1.025-1.538 1.653l-.044.044c-.417.417-.614.688-.726.943-.108.249-.17.563-.17 1.127 0 .108.003.245.007.4.012.396.026.909-.013 1.357-.057.656-.236 1.476-.864 2.099-.622.617-1.44.792-2.091.847-.444.038-.953.023-1.347.012-.155-.004-.292-.008-.4-.008-.552 0-.862.056-1.106.156-.243.1-.504.281-.897.674-.084.084-.194.202-.322.339-.287.308-.66.708-1.01 1.014-.53.463-1.29.988-2.225.988s-1.695-.525-2.225-.988c-.35-.306-.723-.706-1.01-1.014a15 15 0 0 0-.322-.34c-.393-.392-.654-.572-.897-.673-.244-.1-.554-.156-1.106-.156-.108 0-.245.004-.4.008-.394.012-.903.026-1.347-.012-.652-.055-1.468-.23-2.091-.847-.628-.623-.807-1.443-.864-2.099-.039-.448-.025-.96-.013-1.357.004-.155.008-.292.008-.4 0-.564-.063-.878-.171-1.127-.112-.255-.309-.526-.726-.943l-.044-.044c-.628-.628-1.166-1.166-1.538-1.653-.396-.52-.691-1.092-.691-1.793s.295-1.273.691-1.793c.372-.487.91-1.024 1.538-1.653l.044-.044c.644-.644.897-1.204.897-2.07 0-.108-.004-.245-.008-.4-.012-.394-.026-.903.012-1.347.055-.652.23-1.469.847-2.091.623-.628 1.443-.807 2.099-.864.448-.039.96-.025 1.357-.013.155.004.292.008.4.008.866 0 1.427-.253 2.07-.897l.044-.044c.629-.629 1.166-1.166 1.653-1.538"
              fill="#17aa5c"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M19.554 10.918a1.25 1.25 0 0 1 .153 1.761l-5.25 6.25a1.25 1.25 0 0 1-1.79.129l-2.25-2.01a1.25 1.25 0 1 1 1.665-1.864l1.29 1.15 4.42-5.263a1.25 1.25 0 0 1 1.762-.153"
              fill="#17aa5c"
            />
          </svg>
        </div>
      );

    case "theme-loader":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid"
            style={{ margin: "auto", display: "block" }}
          >
            <circle
              cx="50"
              cy="50"
              fill="none"
              stroke={iconStrokeColor}
              strokeWidth="10"
              r="35"
              strokeDasharray="164.93361431346415 56.97787143782138"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                repeatCount="indefinite"
                dur="1s"
                values="0 50 50;360 50 50"
                keyTimes="0;1"
              ></animateTransform>
            </circle>
          </svg>
        </div>
      );

    case "download-svg":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 22.283c5.523 0 10-4.477 10-10s-4.477-10-10-10-10 4.477-10 10 4.477 10 10 10Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
            />
            <path
              d="M12 7.283v5.5m-2-1.5 1.293 1.293c.333.333.5.5.707.5s.374-.167.707-.5L14 11.283m-5.01 5h6"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "dash-icon":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 154 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <mask id={`id_${randomId}`} fill="#fff">
              <path d="M7.325.516A2.7 2.7 0 0 1 8.948 0c.54 0 1.082.258 1.487.516l4.734 3.352c.542.388 1.218.388 1.624 0L21.527.516c.946-.644 2.3-.644 3.246 0l4.734 3.352c.54.388 1.217.388 1.623 0L35.864.516c.947-.644 2.3-.644 3.246 0l4.87 3.352c.345.248.745.337 1.095.269a1.06 1.06 0 0 0 .528-.269L50.337.516c.946-.644 2.299-.644 3.246 0l4.734 3.352c.541.388 1.217.388 1.623 0L64.674.516c.947-.644 2.3-.644 3.246 0l4.734 3.352c.347.249.75.338 1.102.267q.116-.023.224-.07l.297-.197L78.903.516c.268-.191.537-.32.805-.4A2.8 2.8 0 0 1 80.527 0c.34 0 .68.102.986.242.18.083.35.178.501.274l4.734 3.352c.542.388 1.218.388 1.623 0L93.107.516c.946-.644 2.3-.644 3.246 0l4.734 3.352c.303.218.65.314.967.287.248-.022.478-.117.656-.287l4.734-3.352c.947-.644 2.299-.644 3.246 0l4.87 3.352c.54.388 1.217.388 1.623 0l4.734-3.352c.946-.644 2.299-.644 3.246 0l4.734 3.352c.541.388 1.217.388 1.623 0l4.734-3.352c.947-.644 2.299-.644 3.246 0l4.734 3.352c.541.388 1.218.388 1.623 0l3.111-2.191c.677-.387 1.353-.645 2.029-.516.677.13 1.353.516 1.759 1.032.406.644.676 1.289.541 1.933a2.85 2.85 0 0 1-1.082 1.677L146.668 9.8c-.947.644-2.299.644-3.246 0l-4.734-3.354c-.541-.386-1.217-.386-1.623 0L132.331 9.8c-.947.644-2.3.644-3.247 0l-4.734-3.354c-.541-.386-1.217-.386-1.623 0L117.993 9.8c-.947.644-2.299.644-3.246 0l-4.734-3.354c-.541-.386-1.217-.386-1.623 0L103.656 9.8c-.947.644-2.3.644-3.247 0l-4.734-3.354a1.5 1.5 0 0 0-.83-.29 1.1 1.1 0 0 0-.793.29L89.318 9.8c-.947.644-2.299.644-3.246 0l-4.734-3.354c-.423-.302-.93-.368-1.323-.197l-.3.197L75.089 9.8c-.947.644-2.3.644-3.246 0l-4.734-3.354c-.541-.386-1.217-.386-1.623 0L60.752 9.8c-.947.644-2.3.644-3.247 0l-4.734-3.354c-.54-.386-1.217-.386-1.623 0L46.414 9.8c-.947.644-2.3.644-3.246 0l-4.734-3.354c-.541-.386-1.217-.386-1.623 0L32.077 9.8c-.947.644-2.3.644-3.246 0l-4.735-3.354c-.54-.386-1.217-.386-1.623 0L17.74 9.801c-.946.644-2.299.644-3.246 0L9.76 6.447c-.541-.386-1.217-.386-1.623 0L5.025 8.64c-.676.387-1.353.645-2.029.515a3.1 3.1 0 0 1-.834-.29 2.8 2.8 0 0 1-.924-.741c-.947-1.16-.676-2.708.54-3.61z" />
            </mask>
            <path
              d="M7.325.516A2.7 2.7 0 0 1 8.948 0c.54 0 1.082.258 1.487.516l4.734 3.352c.542.388 1.218.388 1.624 0L21.527.516c.946-.644 2.3-.644 3.246 0l4.734 3.352c.54.388 1.217.388 1.623 0L35.864.516c.947-.644 2.3-.644 3.246 0l4.87 3.352c.345.248.745.337 1.095.269a1.06 1.06 0 0 0 .528-.269L50.337.516c.946-.644 2.299-.644 3.246 0l4.734 3.352c.541.388 1.217.388 1.623 0L64.674.516c.947-.644 2.3-.644 3.246 0l4.734 3.352c.347.249.75.338 1.102.267q.116-.023.224-.07l.297-.197L78.903.516c.268-.191.537-.32.805-.4A2.8 2.8 0 0 1 80.527 0c.34 0 .68.102.986.242.18.083.35.178.501.274l4.734 3.352c.542.388 1.218.388 1.623 0L93.107.516c.946-.644 2.3-.644 3.246 0l4.734 3.352c.303.218.65.314.967.287.248-.022.478-.117.656-.287l4.734-3.352c.947-.644 2.299-.644 3.246 0l4.87 3.352c.54.388 1.217.388 1.623 0l4.734-3.352c.946-.644 2.299-.644 3.246 0l4.734 3.352c.541.388 1.217.388 1.623 0l4.734-3.352c.947-.644 2.299-.644 3.246 0l4.734 3.352c.541.388 1.218.388 1.623 0l3.111-2.191c.677-.387 1.353-.645 2.029-.516.677.13 1.353.516 1.759 1.032.406.644.676 1.289.541 1.933a2.85 2.85 0 0 1-1.082 1.677L146.668 9.8c-.947.644-2.299.644-3.246 0l-4.734-3.354c-.541-.386-1.217-.386-1.623 0L132.331 9.8c-.947.644-2.3.644-3.247 0l-4.734-3.354c-.541-.386-1.217-.386-1.623 0L117.993 9.8c-.947.644-2.299.644-3.246 0l-4.734-3.354c-.541-.386-1.217-.386-1.623 0L103.656 9.8c-.947.644-2.3.644-3.247 0l-4.734-3.354a1.5 1.5 0 0 0-.83-.29 1.1 1.1 0 0 0-.793.29L89.318 9.8c-.947.644-2.299.644-3.246 0l-4.734-3.354c-.423-.302-.93-.368-1.323-.197l-.3.197L75.089 9.8c-.947.644-2.3.644-3.246 0l-4.734-3.354c-.541-.386-1.217-.386-1.623 0L60.752 9.8c-.947.644-2.3.644-3.247 0l-4.734-3.354c-.54-.386-1.217-.386-1.623 0L46.414 9.8c-.947.644-2.3.644-3.246 0l-4.734-3.354c-.541-.386-1.217-.386-1.623 0L32.077 9.8c-.947.644-2.3.644-3.246 0l-4.735-3.354c-.54-.386-1.217-.386-1.623 0L17.74 9.801c-.946.644-2.299.644-3.246 0L9.76 6.447c-.541-.386-1.217-.386-1.623 0L5.025 8.64c-.676.387-1.353.645-2.029.515a3.1 3.1 0 0 1-.834-.29 2.8 2.8 0 0 1-.924-.741c-.947-1.16-.676-2.708.54-3.61z"
              stroke={iconStrokeColor}
              strokeWidth="2"
              mask={`url(#id_${randomId})`}
            />
          </svg>
        </div>
      );

    case "pencil-edit-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m11.634 3.262.702-.701a1.488 1.488 0 1 1 2.103 2.103l-.7.702m-2.105-2.104L6.917 7.979c-.36.36-.614.81-.738 1.303l-.512 2.051 2.05-.513a2.8 2.8 0 0 0 1.304-.737l4.717-4.717m-2.104-2.104 2.104 2.104"
              stroke={iconStrokeColor}
              strokeWidth="1.063"
              strokeLinejoin="round"
            />
            <path
              d="M13.458 9.562c0 2.33 0 3.493-.643 4.277q-.178.215-.393.393c-.783.643-1.948.643-4.276.643h-.354c-2.672 0-4.007 0-4.837-.83s-.83-2.165-.83-4.837v-.354c0-2.329 0-3.493.643-4.276q.178-.217.393-.393c.784-.643 1.948-.643 4.277-.643"
              stroke={iconStrokeColor}
              strokeWidth="1.063"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "favorite":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.786 2.83c-1.9-1.166-3.557-.696-4.553.052-.409.306-.613.46-.733.46s-.324-.154-.733-.46c-.996-.748-2.653-1.218-4.553-.053C.721 4.36.157 9.403 5.907 13.66c1.095.81 1.643 1.216 2.593 1.216s1.498-.405 2.593-1.216c5.75-4.256 5.186-9.3 2.693-10.83Z"
              stroke={iconStrokeColor}
              strokeWidth="1.063"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "home-active":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.001 13.625c.403 0 .65 0 .834.013.17.012.21.03.206.029v-.001c.1.041.183.112.242.2l.051.094.008.034.02.17c.012.186.013.431.013.835v3.459h-2.75l.002-3.46c0-.402.001-.648.014-.833a1 1 0 0 1 .027-.205.54.54 0 0 1 .2-.244l.094-.05a1 1 0 0 1 .205-.028c.185-.012.43-.013.834-.013ZM10 1.542c.603 0 1.157.203 1.803.593.635.384 1.37.957 2.336 1.71l.985.77h.001c1.177.918 1.807 1.424 2.148 2.125.342.7.352 1.51.352 3.006v1.944c0 1.55-.001 2.728-.123 3.64-.124.925-.375 1.595-.89 2.112s-1.182.768-2.104.893a12 12 0 0 1-.883.076v-3.433c0-.364 0-.692-.019-.967-.02-.29-.064-.6-.193-.912a2.8 2.8 0 0 0-1.513-1.512 2.6 2.6 0 0 0-.691-.173l-.22-.02c-.275-.02-.604-.02-.968-.02H9.98c-.363 0-.691 0-.965.02a2.8 2.8 0 0 0-.912.193 2.8 2.8 0 0 0-1.512 1.511c-.13.313-.175.623-.194.912-.02.275-.019.603-.02.967l-.001 3.434a12 12 0 0 1-.883-.076c-.921-.125-1.59-.376-2.104-.893-.515-.517-.766-1.187-.89-2.112-.122-.912-.123-2.09-.123-3.64V9.746c0-1.496.01-2.305.352-3.006S3.7 5.533 4.877 4.615l.986-.77c.965-.753 1.7-1.326 2.335-1.71.645-.39 1.2-.593 1.803-.593Z"
              fill={iconFillColor}
              stroke={iconStrokeColor}
            />
          </svg>
        </div>
      );

    case "add-square-2":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".3"
              d="M10.048 1.458c1.825 0 3.26 0 4.379.15 1.147.155 2.057.478 2.772 1.193s1.038 1.625 1.192 2.772c.15 1.12.15 2.554.15 4.38v.095c0 1.825 0 3.26-.15 4.379-.154 1.147-.477 2.057-1.192 2.772s-1.625 1.038-2.772 1.192c-1.12.15-2.554.15-4.38.15h-.095c-1.825 0-3.26 0-4.379-.15-1.147-.154-2.057-.477-2.772-1.192s-1.038-1.625-1.192-2.772c-.15-1.12-.15-2.554-.15-4.38v-.095c0-1.825 0-3.26.15-4.379.154-1.147.477-2.057 1.192-2.772s1.625-1.038 2.772-1.192c1.12-.15 2.554-.15 4.38-.15z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10 5.833c.46 0 .833.373.833.834v2.5h2.5a.833.833 0 1 1 0 1.666h-2.5v2.5a.833.833 0 1 1-1.666 0v-2.5h-2.5a.833.833 0 1 1 0-1.666h2.5v-2.5c0-.46.373-.834.833-.834"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "analytics-up-2":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.833 15v-1.667M10 15v-2.5m4.167 2.5v-4.167M2.083 10c0-3.732 0-5.598 1.16-6.757 1.159-1.16 3.025-1.16 6.757-1.16s5.598 0 6.757 1.16c1.16 1.16 1.16 3.025 1.16 6.757s0 5.598-1.16 6.757c-1.16 1.16-3.025 1.16-6.757 1.16s-5.598 0-6.757-1.16c-1.16-1.16-1.16-3.025-1.16-6.757"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4.993 9.572c1.796.06 5.869-.211 8.185-3.888M11.66 5.24l1.563-.251c.19-.025.47.126.539.305l.413 1.366"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case "home-bulk":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M9.526 2.049c.826-.5 1.6-.799 2.474-.799s1.648.3 2.474.799c.8.483 1.714 1.197 2.861 2.093l1.183.923c1.376 1.073 2.266 1.767 2.75 2.76.483.992.483 2.122.482 3.87v2.333c0 1.844 0 3.305-.153 4.448-.158 1.176-.49 2.127-1.237 2.878-.748.75-1.698 1.084-2.87 1.242-1.14.154-2.596.154-4.433.154h-2.113c-1.838 0-3.294 0-4.433-.154-1.173-.158-2.122-.491-2.87-1.242-.749-.75-1.08-1.702-1.238-2.878-.153-1.143-.153-2.604-.153-4.448v-2.332c0-1.75 0-2.88.483-3.871.483-.993 1.373-1.687 2.749-2.76l1.183-.923c1.148-.896 2.062-1.61 2.861-2.093"
              fill={iconFillColor}
            />
            <path
              d="M15.75 22.725c-.79.025-1.684.025-2.694.025h-2.113c-1.01 0-1.903 0-2.693-.025l.002-4.753c0-.444 0-.814.02-1.118.023-.317.07-.616.19-.906a2.75 2.75 0 0 1 1.49-1.49c.29-.12.588-.166.905-.187.304-.021.725-.021 1.169-.021s.815 0 1.119.02c.316.022.616.069.906.189a2.75 2.75 0 0 1 1.49 1.49c.12.29.166.59.188.906.02.304.02.675.02 1.119z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "wallet-bulk":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M7.577 4.214c.2-.462.3-.693.212-.829-.089-.135-.324-.135-.793-.135H4.182A2.93 2.93 0 0 0 1.25 6.175v7.871c0 1.778 0 3.211.152 4.338.158 1.17.495 2.156 1.28 2.938.784.783 1.771 1.12 2.944 1.277 1.13.151 2.566.151 4.348.151h6.004c1.323 0 2.415 0 3.278-.116.907-.121 1.708-.387 2.35-1.026.64-.64.906-1.439 1.028-2.344.116-.861.116-1.95.116-3.27v-2.088c0-1.32 0-2.409-.116-3.27-.122-.905-.388-1.704-1.029-2.344s-1.442-.905-2.349-1.026c-.626-.123-2.447-.129-3.278-.116H4.18a.976.976 0 1 1 0-1.95h2.591c.218 0 .327 0 .405-.056.079-.057.116-.166.19-.386a7 7 0 0 1 .21-.544"
              fill={iconFillColor}
            />
            <path
              d="M19.5 15a2 2 0 1 0-4 0 2 2 0 0 0 4 0m-.044-8.968c.107.014.2-.078.178-.185a5.752 5.752 0 0 0-11.199-.302.286.286 0 0 0 .283.355h7.25a49 49 0 0 1 1.755.007c.597.015 1.293.045 1.733.125"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "report-bulk":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M12.057 1.75c2.19 0 3.912 0 5.255.18 1.377.186 2.469.573 3.327 1.43.858.86 1.245 1.951 1.43 3.328.181 1.343.181 3.064.181 5.255v.114c0 2.19 0 3.912-.18 5.255-.186 1.377-.573 2.469-1.43 3.327-.86.858-1.951 1.245-3.328 1.43-1.343.181-3.064.181-5.255.181h-.114c-2.19 0-3.912 0-5.255-.18-1.377-.186-2.469-.573-3.327-1.43-.858-.86-1.245-1.951-1.43-3.328-.181-1.343-.181-3.064-.181-5.255v-.114c0-2.19 0-3.912.18-5.255.186-1.377.573-2.469 1.43-3.327.86-.858 1.951-1.245 3.328-1.43 1.343-.181 3.064-.181 5.255-.181z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7 15.25a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-1.5 0v-2a.75.75 0 0 1 .75-.75m5-1a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3a.75.75 0 0 1 .75-.75m5-2a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0v-5a.75.75 0 0 1 .75-.75m-.355-6.83a1.4 1.4 0 0 0-.786-.168 6 6 0 0 0-.713.094l-1.268.209a.75.75 0 1 0 .244 1.48l.724-.12C12.963 9.558 9.953 10.75 6 10.75a.75.75 0 0 0 0 1.5c4.322 0 7.899-1.344 10.132-4.556l.147.513a.75.75 0 0 0 1.442-.414l-.318-1.11-.01-.034a5 5 0 0 0-.204-.608 1.3 1.3 0 0 0-.544-.621"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "settings-bulk":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M10.598 22.75a1.74 1.74 0 0 1-.848-.303 1.74 1.74 0 0 1-.556-.707c-.106-.228-.642-1.829-.642-1.829s-.262-.443-.478-.584c-.422-.278-.848-.338-1.126-.278 0 0-1.882.53-2.147.572-.296.047-.62.053-.953-.082-.335-.136-.562-.365-.741-.604l-1.439-2.482a1.73 1.73 0 0 1-.16-.89c.036-.337.178-.606.342-.836.148-.207 1.39-1.59 1.606-1.829 0 0 .26-.399.26-.898 0-.585-.26-.898-.26-.898S1.998 9.48 1.85 9.273a1.74 1.74 0 0 1-.342-.836c-.035-.338.048-.63.16-.89.102-.232 1.439-2.482 1.439-2.482.179-.24.406-.468.74-.604.335-.135.658-.13.954-.082.265.042 1.817.478 2.147.571 0 0 .53.115 1.126-.277a1.25 1.25 0 0 0 .478-.584s.536-1.6.642-1.83a1.74 1.74 0 0 1 .556-.706 1.74 1.74 0 0 1 .848-.303h2.804c.28.032.574.106.848.303s.437.452.556.707c.106.228.642 1.829.642 1.829.096.24.262.443.478.584.597.392 1.126.277 1.126.277.33-.093 1.882-.53 2.147-.571.296-.047.62-.053.953.082.335.136.562.365.741.604 0 0 1.337 2.25 1.439 2.482.112.26.195.552.16.89a1.73 1.73 0 0 1-.342.836c-.148.207-1.606 1.829-1.606 1.829s-.26.313-.26.898c0 .5.26.898.26.898.215.238 1.458 1.622 1.606 1.829.164.23.306.499.342.836.035.338-.048.63-.16.89l-1.439 2.482c-.179.239-.406.468-.74.604-.335.135-.658.13-.954.082-.265-.042-2.147-.572-2.147-.572-.278-.06-.704 0-1.126.278-.216.14-.478.584-.478.584s-.536 1.6-.642 1.83c-.119.254-.281.509-.556.706a1.74 1.74 0 0 1-.848.303z"
              fill={iconFillColor}
            />
            <path
              d="M15.52 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "support-bulk":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M3.172 10.325c.34-.42.937-1.153 1.992-1.068.357.029.699.185 1.062.351.272.124.689.313.902.498.623.542.622 1.257.622 1.67v4.448c0 .413.001 1.128-.622 1.67-.213.185-.48.307-.753.43-.363.166-.854.39-1.211.42-1.045.084-1.63-.629-1.975-1.048a26 26 0 0 0-.338-.398 18 18 0 0 1-.65-.784c-.329-.429-.657-.943-.82-1.54a3.7 3.7 0 0 1 0-1.948c.118-.433.332-.815.615-1.217.274-.388.72-.93 1.176-1.484m17.656 0c-.34-.42-.937-1.153-1.992-1.068-.357.029-.699.185-1.062.351-.272.124-.689.313-.902.498-.623.542-.622 1.257-.622 1.67v4.448c0 .413 0 1.128.622 1.67.213.185.48.307.753.43.363.166.854.39 1.211.42 1.046.084 1.63-.629 1.975-1.048.087-.106.222-.264.338-.398.212-.246.453-.524.651-.784.328-.429.656-.943.82-1.54a3.7 3.7 0 0 0 0-1.948c-.12-.433-.333-.815-.616-1.217-.274-.388-.72-.93-1.176-1.484"
              fill={iconFillColor}
            />
            <path
              d="M5.194 8.87c0-3.041 2.921-5.715 6.806-5.715s6.806 2.674 6.806 5.714v.39l.03-.002c.979-.08 1.563.546 1.914.972v-1.36c0-4.323-4.044-7.619-8.75-7.619S3.25 4.546 3.25 8.869v1.36c.351-.426.935-1.051 1.914-.972l.03.003zm13.538 9.86q.053.009.104.014c.986.08 1.562-.55 1.913-.973q-.02 1.698-.82 2.828c-.553.777-1.326 1.265-2.17 1.573-1.588.579-3.632.578-5.445.578H12.2a.937.937 0 0 1-.95-.923c0-.51.425-.923.95-.923 1.96 0 3.663-.013 4.891-.46.581-.212.996-.502 1.274-.894a2.4 2.4 0 0 0 .367-.82"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "share-05":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.75 4.958c.549.114.963.304 1.295.62.83.791.83 2.063.83 4.608s0 3.816-.83 4.607c-.83.79-2.165.79-4.837.79H7.792c-2.672 0-4.007 0-4.837-.79s-.83-2.063-.83-4.607 0-3.817.83-4.607c.333-.317.746-.507 1.295-.62"
              stroke={iconStrokeColor}
              strokeWidth="1.063"
              strokeLinecap="round"
            />
            <path
              d="m8.518 1.417-.018 8.5m.018-8.5a.5.5 0 0 0-.334.124c-.642.542-1.809 1.95-1.809 1.95m2.143-2.074a.5.5 0 0 1 .298.124c.642.542 1.809 1.95 1.809 1.95"
              stroke={iconStrokeColor}
              strokeWidth="1.063"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "column-icon-2":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.5 4.84376C12.8451 4.84376 13.125 4.56393 13.125 4.21876C13.125 3.87358 12.8451 3.59376 12.5 3.59376H4.99999L5 2.85518L5.00002 2.83402C5.00016 2.74874 5.00035 2.62449 4.98412 2.51874C4.9664 2.40319 4.89882 2.10007 4.57667 1.94609C4.2569 1.79324 3.97614 1.92558 3.87103 1.98466C3.77696 2.03753 3.67879 2.11453 3.61221 2.16674L3.59559 2.17978C3.31513 2.39903 2.92418 2.71734 2.59859 3.03191C2.43714 3.18791 2.27664 3.35738 2.15208 3.52368C2.08973 3.60692 2.02661 3.70221 1.97699 3.80505C1.93039 3.90166 1.875 4.04682 1.875 4.21874C1.875 4.39066 1.93039 4.53582 1.97699 4.63243C2.02661 4.73526 2.08973 4.83055 2.15208 4.91379C2.27664 5.08009 2.43713 5.24956 2.59859 5.40556C2.92416 5.72014 3.31511 6.03845 3.59557 6.25769L3.61219 6.27075C3.67876 6.32294 3.77694 6.4 3.87101 6.45281C3.97612 6.51194 4.25687 6.64425 4.57665 6.49144C4.89881 6.33744 4.96638 6.03431 4.98411 5.91876C5.00034 5.81301 5.00014 5.68876 5.00001 5.60348L4.99999 5.58233V4.84376H12.5Z"
              fill="#191F19"
            />
            <path
              d="M2.5 11.4063C2.15482 11.4063 1.875 11.1264 1.875 10.7813C1.875 10.4361 2.15482 10.1563 2.5 10.1563H9.99998V9.4177L9.99992 9.39651C9.99979 9.31126 9.99961 9.18701 10.0159 9.08126C10.0335 8.9657 10.1012 8.66257 10.4233 8.50857C10.743 8.35576 11.0238 8.48807 11.1289 8.5472C11.223 8.60001 11.3212 8.67701 11.3877 8.72926L11.4044 8.74226C11.6849 8.96157 12.0758 9.27982 12.4014 9.59445C12.5629 9.75045 12.7233 9.91988 12.8479 10.0862C12.9102 10.1694 12.9734 10.2647 13.023 10.3676C13.0696 10.4641 13.125 10.6093 13.125 10.7813C13.125 10.9532 13.0695 11.0983 13.023 11.1949C12.9734 11.2978 12.9102 11.3931 12.8479 11.4763C12.7233 11.6426 12.5629 11.8121 12.4014 11.9681C12.0758 12.2826 11.6849 12.6009 11.4044 12.8202L11.3878 12.8333C11.3212 12.8854 11.223 12.9625 11.129 13.0153C11.0239 13.0744 10.7431 13.2068 10.4233 13.0539C10.1012 12.8999 10.0336 12.5968 10.0159 12.4813C9.99961 12.3755 9.99979 12.2513 9.99998 12.166V12.1448V11.4063H2.5Z"
              fill="#191F19"
            />
          </svg>
        </div>
      );

    case "money-bag-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17.452 14.03a13.14 13.14 0 0 0-3.73-7.18c-.43-.42-.646-.629-1.121-.823-.476-.194-.885-.194-1.703-.194H9.102c-.818 0-1.227 0-1.703.194-.475.194-.69.404-1.121.822a13.14 13.14 0 0 0-3.73 7.18c-.407 2.449 1.851 4.305 4.376 4.305h6.152c2.525 0 4.783-1.856 4.376-4.304"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.047 3.702c-.172-.25-.42-.59.094-.667.529-.08 1.078.282 1.616.275.487-.007.735-.223 1-.53.28-.325.714-1.113 1.243-1.113s.963.788 1.243 1.112c.265.309.513.524 1 .531.538.007 1.087-.355 1.616-.275.515.077.266.417.094.667l-.777 1.132c-.333.484-.5.726-.847.862-.348.137-.798.137-1.697.137H9.368c-.899 0-1.349 0-1.697-.137-.348-.136-.514-.378-.846-.862z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M11.356 10.766c-.18-.665-1.098-1.266-2.198-.817-1.101.45-1.276 1.894.389 2.047.752.07 1.243-.08 1.692.344.45.424.533 1.602-.615 1.92s-2.286-.179-2.41-.883M9.868 9.16v.633m0 4.564v.636"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "user-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 25 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.078 15.482c-1.415.842-5.125 2.562-2.865 4.715C5.316 21.248 6.545 22 8.09 22h8.818c1.546 0 2.775-.752 3.878-1.803 2.26-2.153-1.45-3.873-2.865-4.715a10.66 10.66 0 0 0-10.844 0"
              stroke={iconStrokeColor}
              fill={iconFillColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M17 6.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z"
              stroke={iconStrokeColor}
              fill={iconFillColor}
              strokeWidth="1.5"
            />
          </svg>
        </div>
      );

    case "pencil-edit-03":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m13.687 3.838.825-.825a1.75 1.75 0 0 1 2.475 2.475l-.825.825m-2.475-2.475-5.55 5.549a3.3 3.3 0 0 0-.867 1.533l-.603 2.413 2.413-.603a3.3 3.3 0 0 0 1.533-.868l5.55-5.55m-2.476-2.474 2.475 2.475"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M15.833 11.25c0 2.74 0 4.11-.756 5.031a3.3 3.3 0 0 1-.462.462c-.922.757-2.292.757-5.032.757h-.416c-3.143 0-4.714 0-5.69-.977-.977-.976-.977-2.547-.977-5.69v-.417c0-2.74 0-4.109.757-5.03q.208-.255.462-.463c.922-.756 2.291-.756 5.031-.756"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "date-icon-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.167 10.834h4.166m-6.666 0h.007m4.16 3.333H6.666m6.666 0h-.007M15 1.667v1.666M5 1.667v1.666m-2.917 6.87c0-3.631 0-5.447 1.044-6.575C4.17 2.5 5.85 2.5 9.208 2.5h1.584c3.358 0 5.038 0 6.081 1.128s1.044 2.944 1.044 6.575v.428c0 3.63 0 5.446-1.044 6.574-1.043 1.128-2.723 1.128-6.081 1.128H9.208c-3.358 0-5.038 0-6.081-1.128s-1.044-2.943-1.044-6.574zM2.5 6.667h15"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "idea-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 25 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="m15.066 20.724.116-.603H9.825l.115.603c.126.659.19.988.33 1.249.22.402.574.706.995.85.272.094.594.094 1.238.094s.966 0 1.238-.094c.421-.144.776-.448.995-.85.141-.26.204-.59.33-1.25M12.502 5.73c-3.74 0-6.77 3.127-6.77 6.984 0 1.68 1.04 3.953 2.603 6.082l.929-.927h6.71l.695.927c1.562-2.13 2.604-4.367 2.604-6.082 0-3.857-3.031-6.985-6.77-6.985"
              fill={iconFillColor}
            />
            <path
              d="M15.124 20.11c1.053-.34 1.475-1.304 1.594-2.273.035-.29-.203-.53-.495-.53h-7.39a.503.503 0 0 0-.508.556c.116.967.41 1.674 1.525 2.247m5.274 0H9.85m5.274 0c-.126 2.026-.711 2.828-2.614 2.806-2.036.037-2.504-.954-2.66-2.806"
              stroke={iconStrokeColor}
              strokeWidth="1.563"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.345 15.625a7.15 7.15 0 0 1-.614-2.91c0-3.858 3.032-6.986 6.771-6.986 3.74 0 6.77 3.128 6.77 6.985 0 1.04-.219 2.025-.613 2.911"
              stroke={iconStrokeColor}
              strokeWidth="1.563"
              strokeLinecap="round"
            />
            <path
              d="M12.502 2.083v1.042M22.919 12.5h-1.042m-18.75 0H2.085m17.782-7.365-.736.737m-13.257 0-.737-.737"
              stroke={iconStrokeColor}
              strokeWidth="1.563"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "money-bag-03":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.5.781c-.405 0-.696.256-.85.41-.064.065-.124.141-.185.218-.114.145-.232.293-.386.375-.167.088-.374.028-.552-.023l-.092-.025c-.186-.049-.47-.122-.77-.082a.8.8 0 0 0-.436.177.48.48 0 0 0-.16.446c.028.16.128.292.225.417l.558.718.025.033c.135.175.272.352.452.484.141.104.32.134.496.134h3.35c.175 0 .354-.03.495-.134.18-.132.317-.309.452-.484l.025-.033.558-.718c.098-.125.197-.256.225-.417a.48.48 0 0 0-.16-.446.8.8 0 0 0-.435-.177c-.3-.04-.585.033-.77.082l-.093.025c-.178.051-.385.11-.551.023-.155-.082-.272-.23-.387-.375a2 2 0 0 0-.185-.217c-.154-.155-.445-.41-.85-.41m5.896 9.779a10 10 0 0 0-2.874-5.49 1.3 1.3 0 0 0-.164-.142 1.5 1.5 0 0 0-.565-.229c-.086-.011-.148-.011-.271-.011H5.477c-.123 0-.185 0-.27.011a1.5 1.5 0 0 0-.565.229 2 2 0 0 0-.18.158 10 10 0 0 0-2.859 5.474c-.177 1.06.233 1.99.936 2.64.696.643 1.683 1.019 2.713 1.019h4.496c1.03 0 2.017-.376 2.713-1.019.703-.65 1.112-1.58.935-2.64M7.914 7.378a.469.469 0 0 0-.937 0v.07a1.8 1.8 0 0 0-.655.297c-.305.225-.541.574-.541 1.001 0 .364.132.716.479.95.307.207.72.275 1.185.275.409 0 .622.063.723.129.058.038.113.094.113.285 0 .138-.05.212-.155.275-.133.08-.363.138-.68.138-.334 0-.593-.11-.73-.231a.469.469 0 0 0-.624.698c.235.21.545.355.885.424v.064a.469.469 0 1 0 .937 0V11.7a1.9 1.9 0 0 0 .695-.237c.367-.22.61-.588.61-1.08 0-.44-.163-.824-.54-1.07-.333-.217-.772-.28-1.234-.28-.404 0-.588-.066-.662-.116-.033-.022-.064-.048-.064-.172 0-.06.031-.152.16-.246a.97.97 0 0 1 .566-.167c.335 0 .573.137.67.266a.469.469 0 0 0 .747-.567c-.223-.294-.565-.493-.948-.583z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "money-receive-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M26.9 8.774c-1.148-.355-3.265-.856-6.038-.946a3 3 0 0 1-.177.528c-.287.436-1.1 1.532-1.256 1.73-.284.359-1.764 2.016-2.617 2.518-.232.136-.973.48-1.73.52a3.9 3.9 0 0 1-1.607-.365c-.266-.157-.735-.422-1.187-.82-.36-.315-.71-.677-1.018-1.02a27 27 0 0 1-1.593-2c-1.11-.025-2.39-.147-3.946-.425l-.7-.133c-1.74-.345-3.468.943-3.468 2.791v12.522c0 1.288.884 2.434 2.166 2.716l.816.172c3.972.8 6.434.713 8.596.392 2.319-.344 3.98-.878 6.859-.878 1.829 0 3.484.2 4.603.412.909.118 1.818-.16 2.51-.664.742-.54 1.324-1.41 1.325-2.47V11.16c0-.99-.54-1.977-1.539-2.386"
              fill={iconFillColor}
            />
            <path
              d="M15 2.814c-.69 0-1.25.56-1.25 1.25v3.5l-.86-1.105a1.25 1.25 0 0 0-2.1 1.351s1.015 1.342 1.37 1.756c.351.407.758.849 1.157 1.198a4.4 4.4 0 0 0 .663.492c.21.124.575.307 1.019.307l.162-.009c.37-.037.673-.19.857-.298a4.4 4.4 0 0 0 .663-.492c.399-.35.806-.79 1.156-1.198.356-.415 1.371-1.756 1.371-1.756a1.25 1.25 0 0 0-2.02-1.452l-.939 1.206v-3.5c0-.69-.56-1.25-1.25-1.25m3.751 14.687a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0M1.563 20.872c3.005.64 5.366 3.089 5.83 6.148-.859-.1-1.801-.248-2.848-.459l-.816-.172a2.776 2.776 0 0 1-2.166-2.716zm26.875 2.481c0 1.06-.583 1.93-1.325 2.47-.692.504-1.601.782-2.51.664a22 22 0 0 0-1.55-.233 6.8 6.8 0 0 1 5.384-4.823zM23.185 8.004c1.64.2 2.913.52 3.714.77 1 .407 1.538 1.395 1.538 2.385v2.85a6.85 6.85 0 0 1-5.252-6.005M1.563 11.151c0-1.848 1.729-3.137 3.468-2.792l.7.133q.649.116 1.238.197a6.54 6.54 0 0 1-5.406 4.894z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "payment-success-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M26.9 5.023c-1.264-.391-3.703-.96-6.9-.96-2.96 0-4.926.552-6.907.864-1.855.292-3.945.427-7.362-.185l-.7-.133c-1.74-.345-3.468.944-3.468 2.792v12.522c0 1.288.884 2.434 2.166 2.716l.816.172c3.972.8 6.434.713 8.596.392.493-.073.957-.156 1.409-.24a3.6 3.6 0 0 1-.16-1.064 2.813 2.813 0 0 1 2.797-2.524c.487 0 1.074.168 1.307.252.321.119.663.288 1.015.52l1.052-1.25c.7-.769 1.658-1.768 2.507-2.458.954-.775 2.258-1.723 3.715-2.035a2.8 2.8 0 0 1 1.654.266V7.408c0-.989-.539-1.977-1.538-2.385"
              fill={iconFillColor}
            />
            <path
              d="M28.366 16.77a1.25 1.25 0 0 0-1.473-.798c-1.097.389-2.27 1.167-3.19 1.974-.934.819-1.808 1.77-2.55 2.659a37 37 0 0 0-1.428 1.83 5 5 0 0 0-1.063-.976 3.3 3.3 0 0 0-.917-.436 2.2 2.2 0 0 0-.558-.086 1.25 1.25 0 0 0-.12 2.494 1 1 0 0 1 .208.108c.25.166.744.605 1.294 1.707l.085.144a1.25 1.25 0 0 0 2.088-.033 35 35 0 0 1 2.331-3.15c.693-.83 1.474-1.677 2.277-2.381.817-.716 1.706-1.274 2.373-1.51a1.25 1.25 0 0 0 .643-1.547M18.75 13.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0M1.563 17.12c3.005.641 5.366 3.09 5.83 6.149-.859-.1-1.801-.248-2.848-.459l-.816-.172a2.776 2.776 0 0 1-2.166-2.716zM23.185 4.253c1.64.2 2.913.52 3.714.769 1 .408 1.538 1.396 1.538 2.385v2.85a6.85 6.85 0 0 1-5.252-6.004M1.563 7.4c0-1.848 1.729-3.137 3.468-2.792l.7.133q.649.116 1.238.197a6.54 6.54 0 0 1-5.406 4.894z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "money-remove-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M20.08 4.063c1.704 0 3.078 0 4.16.145 1.125.151 2.072.475 2.824 1.228.753.752 1.077 1.7 1.228 2.825.146 1.08.145 2.455.145 4.158v2.662q0 .771-.006 1.455c-.916-.465-2.054-.454-2.807.188l-1.249 1.173-1.25-1.173c-.868-.777-2.387-.63-3.35.167l-.201.182c-1.03 1.03-1.146 2.71-.192 3.764l1.016 1.037-.824.824a2.8 2.8 0 0 0-.53.74H9.92c-1.703 0-3.077 0-4.158-.146-1.055-.142-1.954-.435-2.682-1.091l-.143-.137c-.753-.752-1.077-1.7-1.228-2.825-.146-1.08-.146-2.455-.145-4.158v-2.662c0-1.703 0-3.077.145-4.158.151-1.126.475-2.073 1.228-2.825.752-.753 1.7-1.077 2.825-1.228 1.08-.146 2.455-.146 4.158-.146z"
              fill={iconFillColor}
            />
            <path
              d="M18.75 13.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0m8.314-8.313c-.752-.752-1.7-1.077-2.825-1.228a17 17 0 0 0-1.67-.122c0 3.214 2.63 5.82 5.845 5.82a17 17 0 0 0-.122-1.645c-.151-1.125-.475-2.073-1.228-2.825m-24.152 0c.752-.752 1.7-1.077 2.825-1.228.494-.066 1.05-.103 1.67-.122 0 3.214-2.63 5.82-5.844 5.82.02-.61.055-1.158.12-1.645.152-1.125.476-2.073 1.229-2.825m0 16.626c.752.752 1.7 1.077 2.825 1.228.494.067 1.05.102 1.67.122 0-3.214-2.63-5.82-5.844-5.82.02.61.055 1.157.12 1.645.152 1.125.476 2.073 1.229 2.825M26.4 18.094a1.25 1.25 0 0 1 1.757 1.757l-.085.096-1.929 1.928 1.929 1.929.085.095a1.25 1.25 0 0 1-1.758 1.758l-.095-.085-1.928-1.93-1.93 1.93a1.25 1.25 0 1 1-1.767-1.768l1.929-1.929-1.929-1.928-.085-.096a1.25 1.25 0 0 1 1.758-1.757l.095.085 1.929 1.929 1.928-1.929z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "money-add-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M20 4.062c3.197 0 5.636.569 6.9.96.998.409 1.537 1.397 1.538 2.386v10.716H26.25v-.937a2.813 2.813 0 0 0-5.625 0v.937h-.937a2.813 2.813 0 0 0-2.344 4.368c-1.467.186-2.696.487-4.203.71-2.162.321-4.624.409-8.596-.391l-.816-.172a2.776 2.776 0 0 1-2.166-2.716V7.4c0-1.849 1.729-3.137 3.468-2.792l.7.133c3.417.612 5.507.476 7.362.184 1.981-.312 3.947-.864 6.907-.864"
              fill={iconFillColor}
            />
            <path
              d="M1.563 17.12c3.005.64 5.366 3.09 5.83 6.148-.859-.1-1.801-.248-2.848-.459l-.816-.172a2.776 2.776 0 0 1-2.166-2.716zM23.185 4.252c1.64.201 2.913.521 3.714.77 1 .408 1.538 1.396 1.538 2.385v2.85a6.85 6.85 0 0 1-5.252-6.005M1.563 7.4c0-1.849 1.729-3.137 3.468-2.792l.7.133q.649.115 1.238.196a6.54 6.54 0 0 1-5.406 4.894zm17.187 6.35a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0m3.438 10.938v-2.5h-2.5a1.25 1.25 0 1 1 0-2.5h2.5v-2.5a1.25 1.25 0 0 1 2.5 0v2.5h2.5a1.25 1.25 0 0 1 0 2.5h-2.5v2.5a1.25 1.25 0 1 1-2.5 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "money-send-flow-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M21.25 22.188c1.177-.007 2.168-.034 2.99-.144 1.125-.152 2.072-.476 2.824-1.229.753-.752 1.077-1.7 1.228-2.824.146-1.081.145-2.455.145-4.16v-2.66c0-1.704 0-3.078-.145-4.16-.142-1.054-.435-1.953-1.091-2.681l-.137-.143c-.752-.752-1.7-1.077-2.825-1.228-1.08-.145-2.455-.145-4.158-.145H9.919c-1.703 0-3.077 0-4.158.145-1.055.142-1.954.435-2.682 1.091l-.143.137c-.753.752-1.077 1.7-1.228 2.825-.146 1.08-.146 2.455-.145 4.159v2.66c0 1.705 0 3.079.145 4.16.151 1.125.475 2.072 1.228 2.824.752.753 1.7 1.077 2.825 1.229.821.11 1.812.137 2.989.143v-.934a2.5 2.5 0 0 1 2.5-2.5h7.5a2.5 2.5 0 0 1 2.5 2.5z"
              fill={iconFillColor}
            />
            <path
              d="M14.063 21.248v5a.937.937 0 1 0 1.874 0v-5a.937.937 0 1 0-1.874 0m3.75 0v2.5a.937.937 0 1 0 1.875 0v-2.5a.937.937 0 1 0-1.875 0m-7.5 0v2.5a.937.937 0 1 0 1.874 0v-2.5a.937.937 0 1 0-1.874 0m8.437-8.749a3.75 3.75 0 1 0-7.5 0 3.75 3.75 0 0 0 7.5 0m8.338 8.287c-.752.752-1.7 1.077-2.825 1.228-.494.067-1.05.103-1.67.122 0-3.214 2.63-5.82 5.845-5.82a17 17 0 0 1-.122 1.645c-.151 1.126-.475 2.073-1.228 2.825m-24.152 0c.752.752 1.7 1.077 2.824 1.228.495.067 1.05.103 1.67.122 0-3.214-2.63-5.82-5.844-5.82.02.61.056 1.158.122 1.645.151 1.126.475 2.073 1.228 2.825M27.088 4.16c-.752-.752-1.7-1.077-2.825-1.228a17 17 0 0 0-1.67-.122c0 3.215 2.63 5.82 5.845 5.82-.02-.61-.056-1.157-.122-1.645-.151-1.125-.476-2.072-1.228-2.825m-24.152 0c.752-.752 1.7-1.077 2.824-1.228.495-.066 1.05-.102 1.67-.122 0 3.215-2.63 5.82-5.844 5.82.02-.61.056-1.157.122-1.645.151-1.125.475-2.072 1.228-2.825"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "money-safe":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M16.321 1.563H13.68c-2.591 0-4.632 0-6.226.214-1.636.22-2.941.68-3.968 1.708-1.027 1.027-1.488 2.332-1.708 3.968-.215 1.594-.215 3.635-.214 6.226v.142c0 2.592 0 4.632.214 6.226.22 1.636.68 2.941 1.708 3.968 1.027 1.027 2.332 1.488 3.968 1.708 1.594.215 3.635.215 6.226.215h2.642c2.592 0 4.632 0 6.226-.215 1.636-.22 2.941-.68 3.968-1.708 1.027-1.027 1.488-2.332 1.708-3.968.215-1.594.215-3.634.215-6.226v-.142c0-2.591 0-4.632-.215-6.226-.22-1.636-.68-2.941-1.708-3.968-1.027-1.027-2.332-1.488-3.968-1.708-1.594-.215-3.634-.215-6.226-.214"
              fill={iconFillColor}
            />
            <path
              d="M21.25 25.847q.693-.044 1.297-.125.634-.083 1.203-.224v2.001a1.25 1.25 0 1 1-2.5 0zm-15-.349q.57.141 1.203.224.604.081 1.297.125V27.5a1.25 1.25 0 1 1-2.5 0z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.875 7.813c.518 0 .938.42.938.937v1.69a3.5 3.5 0 0 1 1.48.849l1.492-.853a.937.937 0 1 1 .93 1.628l-1.48.846a3.4 3.4 0 0 1 0 1.68l1.48.846a.937.937 0 1 1-.93 1.628l-1.492-.853a3.5 3.5 0 0 1-1.48.849v1.69a.938.938 0 0 1-1.875 0v-1.69a3.5 3.5 0 0 1-1.48-.849l-1.493.853a.938.938 0 0 1-.93-1.628l1.48-.846a3.4 3.4 0 0 1 0-1.68l-1.48-.846a.938.938 0 0 1 .93-1.628l1.492.853a3.5 3.5 0 0 1 1.48-.849V8.75c0-.518.42-.937.938-.937m-1.383 5.169.01-.017v-.001a1.59 1.59 0 0 1 1.373-.777c.887 0 1.589.71 1.589 1.563 0 .854-.702 1.563-1.589 1.563a1.576 1.576 0 0 1-1.588-1.563c0-.278.074-.54.205-.768m9.93-4.672a.94.94 0 0 0 .389 1.268c.384.204.53.415.624.784.121.477.128 1.14.128 2.255v2.266c0 1.116-.007 1.779-.128 2.256-.093.368-.24.58-.624.783a.938.938 0 0 0 .879 1.656c.866-.46 1.343-1.114 1.563-1.98.185-.731.185-1.634.185-2.614v-2.467c0-.98 0-1.884-.185-2.615-.22-.866-.697-1.52-1.563-1.98a.94.94 0 0 0-1.268.389"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "idea-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 33 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="m19.888 27.356.152-.796h-7.071l.152.796c.167.87.25 1.304.437 1.648.288.532.756.932 1.312 1.123.36.124.784.124 1.634.124s1.275 0 1.634-.124a2.38 2.38 0 0 0 1.313-1.123c.187-.344.27-.779.437-1.649M16.503 7.563c-4.936 0-8.938 4.128-8.938 9.22C7.565 19 8.94 22 11.003 24.811l1.225-1.224h8.857l.918 1.224c2.062-2.811 3.437-5.764 3.437-8.028 0-5.092-4.001-9.22-8.937-9.22"
              fill={iconFillColor}
            />
            <path
              d="M19.964 26.545c1.39-.45 1.947-1.721 2.103-3 .047-.382-.267-.7-.652-.7l-9.756.001a.664.664 0 0 0-.67.734c.153 1.276.54 2.209 2.013 2.965m6.962 0h-6.962m6.962 0c-.167 2.674-.94 3.733-3.451 3.704-2.687.05-3.306-1.26-3.511-3.704"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8.376 20.625a9.4 9.4 0 0 1-.81-3.842c0-5.092 4-9.22 8.937-9.22s8.937 4.128 8.937 9.22a9.4 9.4 0 0 1-.81 3.842"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M16.503 2.75v1.375M30.253 16.5h-1.375m-24.75 0H2.753m23.471-9.722-.972.973M7.753 7.75l-.972-.972"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "diploma":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 33 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M19.328 1.719c2.527 0 4.528 0 6.094.21 1.612.217 2.917.674 3.946 1.703s1.486 2.334 1.703 3.946c.21 1.566.21 3.568.21 6.094v.156c0 2.527 0 4.528-.21 6.094-.217 1.612-.674 2.917-1.703 3.946-.993.994-2.244 1.454-3.78 1.68l-.393.009c-.163.004-.244.006-.312-.034-.067-.04-.104-.11-.177-.25-.433-.83-.774-1.72-1.036-2.578-.357-1.024-.574-2.265-.639-2.758a6.531 6.531 0 1 0-13.062 0c0 2.34.464 4.568.696 5.39l.02.082a.273.273 0 0 1-.237.313l-.082.003-.757.008h-.027c-2.587-.108-4.536-.45-5.95-1.865-1.03-1.029-1.486-2.334-1.703-3.946-.21-1.566-.21-3.567-.21-6.094v-.156c0-2.527 0-4.528.21-6.094.217-1.612.674-2.917 1.703-3.946s2.334-1.486 3.946-1.703c1.566-.21 3.568-.21 6.094-.21z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M24.406 8.25a1.03 1.03 0 0 1-1.031 1.031H9.625a1.031 1.031 0 0 1 0-2.062h13.75c.57 0 1.031.461 1.031 1.031M16.5 15.469a4.469 4.469 0 1 0 0 8.937 4.469 4.469 0 0 0 0-8.937m7.662 14.073c.32-.38.327-.933.013-1.318-1.071-1.318-1.804-2.907-2.297-4.366-.08-.24-.121-.36-.202-.374-.08-.014-.161.088-.323.292a6.18 6.18 0 0 1-4.853 2.348 6.16 6.16 0 0 1-3.156-.864c-.304-.181-.457-.272-.531-.212s-.022.22.082.54c.781 2.399 1.914 4.031 2.613 5.04l.143.206a1.032 1.032 0 0 0 1.771-.124l1.445-2.89c.061-.121.092-.183.149-.2s.116.017.234.085l3.613 2.065c.432.246.977.15 1.299-.229"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "diploma-purple":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 33 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M19.328 1.719c2.527 0 4.528 0 6.094.21 1.612.217 2.917.674 3.946 1.703s1.486 2.334 1.703 3.946c.21 1.566.21 3.568.21 6.094v.156c0 2.527 0 4.528-.21 6.094-.217 1.612-.674 2.917-1.703 3.946-.993.994-2.244 1.454-3.78 1.68l-.393.009c-.163.004-.244.006-.312-.034-.067-.04-.104-.11-.177-.25-.433-.83-.774-1.72-1.036-2.578-.357-1.024-.574-2.265-.639-2.758a6.531 6.531 0 1 0-13.062 0c0 2.34.464 4.568.696 5.39l.02.082a.273.273 0 0 1-.237.313l-.082.003-.757.008h-.027c-2.587-.108-4.536-.45-5.95-1.865-1.03-1.029-1.486-2.334-1.703-3.946-.21-1.566-.21-3.567-.21-6.094v-.156c0-2.527 0-4.528.21-6.094.217-1.612.674-2.917 1.703-3.946s2.334-1.486 3.946-1.703c1.566-.21 3.568-.21 6.094-.21z"
              fill="url(#a)"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M24.406 8.25a1.03 1.03 0 0 1-1.031 1.031H9.625a1.031 1.031 0 0 1 0-2.062h13.75c.57 0 1.031.461 1.031 1.031"
              fill="url(#b)"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16.5 15.469a4.469 4.469 0 1 0 0 8.937 4.469 4.469 0 0 0 0-8.937m7.662 14.073c.32-.38.327-.933.013-1.318-1.071-1.318-1.804-2.907-2.297-4.366-.08-.24-.121-.36-.202-.374-.08-.014-.161.088-.323.292a6.18 6.18 0 0 1-4.853 2.348 6.16 6.16 0 0 1-3.156-.864c-.304-.181-.457-.272-.531-.212s-.022.22.082.54c.781 2.399 1.914 4.031 2.613 5.04l.143.206a1.032 1.032 0 0 0 1.771-.124l1.445-2.89c.061-.121.092-.183.149-.2s.116.017.234.085l3.613 2.065c.432.246.977.15 1.299-.229"
              fill="url(#c)"
            />
            <defs>
              <linearGradient
                id="a"
                x1="1.719"
                y1="-8.144"
                x2="41.356"
                y2="5.165"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#865ec3" />
                <stop offset=".845" stopColor="#b693eb" />
                <stop offset="1" stopColor="#865ec3" />
              </linearGradient>
              <linearGradient
                id="b"
                x1="8.594"
                y1="6.372"
                x2="12.985"
                y2="15.553"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#865ec3" />
                <stop offset=".845" stopColor="#b693eb" />
                <stop offset="1" stopColor="#865ec3" />
              </linearGradient>
              <linearGradient
                id="c"
                x1="18.219"
                y1="15.469"
                x2="18.219"
                y2="31.28"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#ffe261" />
                <stop offset=".673" stopColor="#edc306" />
                <stop offset="1" stopColor="#fcdc50" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );

    case "pencil-edit-04":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="m19.395 8.636-4.03-4.031-6.13 6.129a4.7 4.7 0 0 0-1.239 2.188l-.724 2.896a.75.75 0 0 0 .91.91l2.896-.724a4.7 4.7 0 0 0 2.188-1.24z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.452 4.25h.062a.972.972 0 0 1 0 1.944c-1.622 0-2.753.002-3.616.104-.842.1-1.301.283-1.637.558a3 3 0 0 0-.405.405c-.275.336-.459.795-.558 1.637-.102.863-.104 1.994-.104 3.616V13c0 1.86.002 3.159.134 4.138.128.95.362 1.454.72 1.813.36.36.863.593 1.814.72.98.133 2.277.135 4.138.135h.486c1.622 0 2.753-.002 3.616-.104.842-.1 1.301-.283 1.637-.559q.222-.181.404-.404c.276-.336.46-.795.559-1.637.102-.863.103-1.994.103-3.616a.972.972 0 0 1 1.945 0v.062c0 1.546 0 2.792-.117 3.782-.121 1.026-.38 1.903-.986 2.643a5 5 0 0 1-.674.674c-.74.607-1.617.865-2.643.986-.99.117-2.237.117-3.782.117h-.62c-1.772 0-3.201 0-4.325-.151-1.167-.157-2.149-.492-2.93-1.273-.78-.78-1.115-1.762-1.272-2.93-.151-1.123-.151-2.552-.151-4.325v-.619c0-1.546 0-2.792.117-3.782.121-1.026.38-1.903.986-2.643q.304-.37.674-.674c.74-.607 1.617-.865 2.643-.986.99-.117 2.236-.117 3.782-.117"
              fill={iconFillColor}
            />
            <path
              d="M20.915 3.085a2.85 2.85 0 0 0-4.03 0l-.46.46 4.03 4.03.46-.46a2.85 2.85 0 0 0 0-4.03"
              fill={iconFillColor}
              fillOpacity=".2"
            />
          </svg>
        </div>
      );

    case "document-validation":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.625.781a3.594 3.594 0 1 0 0 7.188 3.594 3.594 0 0 0 0-7.188m1.406 3.098a.469.469 0 0 0-.312-.883c-.302.106-.582.306-.818.514a6 6 0 0 0-.654.682q-.138.166-.252.315a1.3 1.3 0 0 0-.165-.131l-.003-.002a.75.75 0 0 0-.452-.155.469.469 0 0 0-.073.932l.008.005c.035.023.142.11.27.366a.469.469 0 0 0 .816.042c.101-.144.401-.569.57-.771.17-.204.36-.41.553-.578.197-.173.373-.286.512-.336"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.864.782a4.531 4.531 0 0 0 5.105 7.472v.533c0 1.147 0 2.058-.102 2.772-.105.738-.327 1.333-.82 1.8-.49.462-1.11.667-1.878.765-.75.095-1.71.095-2.93.095H6.51c-1.219 0-2.18 0-2.93-.095-.768-.098-1.386-.303-1.877-.765-.493-.467-.715-1.062-.82-1.8C.78 10.845.78 9.934.78 8.787V6.213c0-1.147 0-2.058.102-2.772.105-.738.327-1.333.82-1.8.49-.462 1.11-.667 1.878-.764C4.33.78 5.29.78 6.51.78h1.353M3.125 8.125c0-.345.28-.625.625-.625h1.943a.625.625 0 1 1 0 1.25H3.75a.625.625 0 0 1-.625-.625M3.75 10a.625.625 0 1 0 0 1.25h5a.625.625 0 1 0 0-1.25z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "cancel-square":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M7.536 1.094c1.369 0 2.444 0 3.284.113.86.115 1.543.357 2.08.894.536.536.778 1.219.893 2.079.113.84.113 1.915.113 3.284v.072c0 1.369 0 2.444-.113 3.284-.115.86-.357 1.543-.894 2.08-.536.536-1.219.778-2.079.893-.84.113-1.915.113-3.284.113h-.072c-1.369 0-2.444 0-3.284-.113-.86-.115-1.543-.357-2.08-.894-.536-.536-.778-1.219-.893-2.079-.113-.84-.113-1.915-.113-3.284v-.072c0-1.369 0-2.444.113-3.284.115-.86.357-1.543.894-2.08.536-.536 1.219-.778 2.079-.893.84-.113 1.915-.113 3.284-.113z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.817 5.183a.625.625 0 0 1 0 .884L8.384 7.5l1.433 1.433a.625.625 0 0 1-.884.884L7.5 8.384 6.067 9.817a.625.625 0 1 1-.884-.884L6.616 7.5 5.183 6.067a.625.625 0 0 1 .884-.884L7.5 6.616l1.433-1.433a.625.625 0 0 1 .884 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "checkmark-square-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M7.536 1.094h-.072c-1.369 0-2.444 0-3.284.113-.86.115-1.543.357-2.08.894-.536.536-.778 1.219-.893 2.079-.113.84-.113 1.915-.113 3.284v.072c0 1.369 0 2.444.113 3.284.115.86.357 1.543.894 2.08.536.536 1.219.778 2.079.893.84.113 1.915.113 3.284.113h.072c1.369 0 2.444 0 3.284-.113.86-.115 1.543-.357 2.08-.894.536-.536.778-1.219.893-2.079.113-.84.113-1.915.113-3.284v-.072c0-1.369 0-2.444-.113-3.284-.115-.86-.357-1.543-.894-2.08-.536-.536-1.219-.778-2.079-.893-.84-.113-1.915-.113-3.284-.113"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.46 6.047a.625.625 0 0 0-.92-.844L6.542 8.472l-1.1-1.102a.625.625 0 0 0-.884.883l1.563 1.563a.625.625 0 0 0 .902-.02z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "link-square-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.563 1.874a.625.625 0 0 1-.624.626c-1.151.002-1.969.018-2.59.119-.603.098-.952.265-1.208.521-.277.277-.45.66-.544 1.357-.096.715-.097 1.66-.097 3.003s.001 2.288.097 3.003c.094.696.267 1.08.544 1.356.276.277.66.45 1.356.544.715.096 1.66.097 3.003.097s2.289-.001 3.003-.097c.697-.094 1.08-.267 1.357-.544.256-.257.423-.605.521-1.208.1-.621.117-1.439.119-2.59a.625.625 0 1 1 1.25.002c-.002 1.13-.016 2.05-.135 2.788-.122.755-.365 1.386-.872 1.892-.547.547-1.238.786-2.073.898-.808.109-1.837.109-3.123.109h-.093c-1.287 0-2.316 0-3.123-.109-.835-.112-1.527-.35-2.074-.898-.548-.547-.786-1.239-.898-2.074-.109-.807-.109-1.836-.109-3.123v-.092c0-1.287 0-2.316.109-3.124.112-.835.35-1.526.898-2.073.506-.507 1.137-.75 1.892-.872.737-.12 1.657-.133 2.787-.135.346 0 .626.279.627.624"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.689 1.324c-.654-.116-1.748-.069-2.297-.037-.724.043-1.021.91-.53 1.402l.782.782-1.706 1.693a.6.6 0 0 0-.095.12L6.434 7.682a.625.625 0 1 0 .882.886L9.794 6.1l.038-.035 1.71-1.697.77.77c.49.49 1.358.193 1.4-.531.033-.55.08-1.643-.036-2.297a1.2 1.2 0 0 0-.304-.618l-.006-.006a1.2 1.2 0 0 0-.677-.363"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "user-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17.806 14.837q.177.104.423.242c.713.402 1.79 1.01 2.529 1.733.461.452.9 1.047.98 1.777.084.776-.254 1.504-.933 2.15-1.172 1.117-2.577 2.011-4.396 2.011H7.591c-1.818 0-3.224-.894-4.395-2.01-.68-.647-1.018-1.375-.933-2.151.08-.73.518-1.325.98-1.777.738-.723 1.816-1.33 2.528-1.733.163-.091.307-.173.423-.242a11.41 11.41 0 0 1 11.612 0"
              fill={iconFillColor}
            />
            <path
              opacity=".4"
              d="M6.75 6.5a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "information-square-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.084 10c0-3.732 0-5.598 1.159-6.757 1.16-1.16 3.025-1.16 6.757-1.16s5.598 0 6.758 1.16c1.159 1.159 1.159 3.025 1.159 6.757s0 5.598-1.16 6.757c-1.159 1.16-3.025 1.16-6.757 1.16s-5.598 0-6.757-1.16c-1.16-1.16-1.16-3.025-1.16-6.757Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
            />
            <path
              d="M10.202 14.167V10c0-.393 0-.59-.122-.711-.122-.122-.319-.122-.711-.122"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9.993 6.667h.008"
              stroke={iconStrokeColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "user-group-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17.312 15c.624 0 1.12-.393 1.567-.942.913-1.125-.586-2.024-1.158-2.464a3.6 3.6 0 0 0-1.888-.76M15 9.166A2.083 2.083 0 0 0 15 5M2.688 15c-.624 0-1.12-.393-1.567-.942-.912-1.125.586-2.024 1.158-2.464a3.6 3.6 0 0 1 1.888-.76m.417-1.667a2.083 2.083 0 0 1 0-4.167"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M6.736 12.593c-.851.526-3.084 1.601-1.724 2.947.664.657 1.404 1.127 2.334 1.127h5.307c.93 0 1.67-.47 2.334-1.127 1.36-1.346-.872-2.42-1.724-2.947a6.21 6.21 0 0 0-6.527 0"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12.916 6.25a2.917 2.917 0 1 1-5.833 0 2.917 2.917 0 0 1 5.833 0Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
            />
          </svg>
        </div>
      );

    case "mail-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m1.667 5 5.76 3.264c2.124 1.204 3.021 1.204 5.145 0L18.333 5"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M1.68 11.23c.054 2.554.081 3.832 1.024 4.778s2.254.979 4.878 1.045c1.617.04 3.218.04 4.836 0 2.623-.066 3.935-.099 4.878-1.045.942-.946.97-2.224 1.024-4.778a57 57 0 0 0 0-2.46c-.054-2.554-.082-3.832-1.024-4.778s-2.255-.979-4.878-1.045a96 96 0 0 0-4.836 0c-2.624.066-3.935.1-4.878 1.045-.943.946-.97 2.224-1.024 4.778a58 58 0 0 0 0 2.46Z"
              stroke={iconStrokeColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "download":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8.5 10.27V3.189m0 7.083c-.496 0-1.423-1.413-1.771-1.771m1.77 1.77c.497 0 1.424-1.412 1.772-1.77m3.896 3.187c0 1.758-.367 2.124-2.125 2.124H4.959c-1.759 0-2.125-.366-2.125-2.124"
              stroke={iconStrokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "view-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M12 4.25c-2.57 0-4.774 1.131-6.48 2.463S2.551 9.62 1.845 10.61l-.053.074c-.253.352-.542.754-.542 1.316s.289.964.542 1.316l.053.074c.706.99 1.968 2.564 3.675 3.897S9.43 19.75 12 19.75s4.774-1.131 6.48-2.463 2.969-2.907 3.675-3.896l.053-.075c.253-.352.542-.754.542-1.316s-.289-.964-.542-1.316l-.053-.074c-.706-.99-1.968-2.564-3.675-3.897S14.57 4.25 12 4.25"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "arrow-left-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m15 6-6 6 6 6"
              stroke={iconStrokeColor}
              strokeWidth={iconStrokeWidth}
              strokeMiterlimit="16"
            />
          </svg>
        </div>
      );

    case "arrow-right-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m9 18 6-6-6-6"
              stroke={iconStrokeColor}
              strokeWidth={iconStrokeWidth}
              strokeMiterlimit="16"
            />
          </svg>
        </div>
      );

    case "calender-01":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 1.667v1.666M5 1.667v1.666"
              stroke={iconStrokeColor}
              strokeWidth={iconStrokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8.333 14.167v-3.044c0-.16-.114-.29-.254-.29H7.5m3.858 3.334 1.129-3.043c.053-.142-.06-.29-.22-.29h-1.434"
              stroke={iconStrokeColor}
              strokeWidth={iconStrokeWidth}
              strokeLinecap="round"
            />
            <path
              d="M2.084 10.203c0-3.631 0-5.447 1.043-6.575S5.85 2.5 9.209 2.5h1.583c3.359 0 5.038 0 6.081 1.128s1.044 2.944 1.044 6.575v.428c0 3.63 0 5.446-1.044 6.574-1.043 1.128-2.722 1.128-6.081 1.128H9.209c-3.36 0-5.039 0-6.082-1.128s-1.043-2.943-1.043-6.574zM5 6.667h10"
              stroke={iconStrokeColor}
              strokeWidth={iconStrokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "profile":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.084 10c0-3.732 0-5.598 1.159-6.757 1.16-1.16 3.025-1.16 6.757-1.16s5.598 0 6.758 1.16c1.159 1.16 1.159 3.025 1.159 6.757s0 5.598-1.16 6.757c-1.159 1.16-3.025 1.16-6.757 1.16s-5.598 0-6.757-1.16c-1.16-1.16-1.16-3.025-1.16-6.757Z"
              stroke={iconStrokeColor}
              strokeWidth={iconStrokeWidth}
            />
            <path
              d="M9.167 5.833h5m-8.333 0h.833M5.834 10h.833m-.833 4.167h.833M9.167 10h5m-5 4.167h5"
              stroke={iconStrokeColor}
              strokeWidth={iconStrokeWidth}
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "analytics-02":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.834 14.167v-3.334M10 14.167V5.833m4.167 8.334v-5"
              stroke={iconStrokeColor}
              strokeWidth={iconStrokeWidth}
              strokeLinecap="round"
            />
            <path
              d="M2.084 10c0-3.732 0-5.598 1.159-6.757 1.16-1.16 3.025-1.16 6.757-1.16s5.598 0 6.758 1.16c1.159 1.16 1.159 3.025 1.159 6.757s0 5.598-1.16 6.757c-1.159 1.16-3.025 1.16-6.757 1.16s-5.598 0-6.757-1.16c-1.16-1.16-1.16-3.025-1.16-6.757Z"
              stroke={iconStrokeColor}
              strokeWidth={iconStrokeWidth}
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "calender-01-bulk":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7 2.125C7 1.57272 6.55228 1.125 6 1.125C5.44772 1.125 5 1.57272 5 2.125V2.83669C5.38593 2.70817 5.80253 2.61723 6.25129 2.552C6.48792 2.51761 6.73733 2.4899 7 2.46757V2.125ZM19 2.83669C18.6141 2.70817 18.1975 2.61723 17.7487 2.552C17.5121 2.51761 17.2627 2.4899 17 2.46757V2.125C17 1.57272 17.4477 1.125 18 1.125C18.5523 1.125 19 1.57272 19 2.125V2.83669Z"
              fill={iconFillColor}
            />
            <path
              opacity="0.4"
              d="M13.0108 2.375C14.9745 2.37498 16.5307 2.37497 17.7487 2.552C19.0072 2.73493 20.0129 3.12006 20.7985 3.96936C21.5764 4.81035 21.9222 5.87292 22.0878 7.20451C22.25 8.50931 22.25 10.1815 22.25 12.3151V12.9349C22.25 15.0685 22.25 16.7407 22.0878 18.0455C21.9222 19.3771 21.5764 20.4397 20.7985 21.2806C20.0129 22.1299 19.0072 22.5151 17.7487 22.698C16.5307 22.875 14.9745 22.875 13.0108 22.875H10.9892C9.02555 22.875 7.46932 22.875 6.25129 22.698C4.99276 22.5151 3.98714 22.1299 3.20154 21.2806C2.42363 20.4397 2.07785 19.3771 1.91225 18.0455C1.74998 16.7407 1.74999 15.0685 1.75 12.935V12.315C1.74999 10.1815 1.74998 8.5093 1.91225 7.20451C2.07785 5.87292 2.42363 4.81035 3.20154 3.96936C3.98714 3.12006 4.99276 2.73493 6.25129 2.552C7.46932 2.37497 9.02554 2.37498 10.9892 2.375H13.0108Z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.59998 12.125C10.3732 12.125 11 12.7518 11 13.525V17.125C11 17.6773 10.5523 18.125 10 18.125C9.44772 18.125 9 17.6773 9 17.125L8.99999 14.125C8.44771 14.125 8 13.6773 8 13.125C8 12.5727 8.44771 12.125 8.99999 12.125H9.59998Z"
              fill={iconFillColor}
            />
            <path
              d="M12 13.125C12 12.5727 12.4477 12.125 13 12.125H14.7207C15.518 12.125 16.2584 12.9145 15.9217 13.822L14.5672 17.4729C14.3751 17.9906 13.7996 18.2547 13.2818 18.0626C12.764 17.8704 12.5 17.295 12.6921 16.7772L13.6761 14.125H13C12.4477 14.125 12 13.6773 12 13.125Z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M5 8.125C5 7.57272 5.44772 7.125 6 7.125H18C18.5523 7.125 19 7.57272 19 8.125C19 8.67728 18.5523 9.125 18 9.125H6C5.44772 9.125 5 8.67728 5 8.125Z"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "profile-bulk":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".4"
              d="M12.057 1.75c2.19 0 3.912 0 5.255.18 1.377.186 2.469.573 3.327 1.43.858.86 1.245 1.951 1.43 3.328.181 1.343.181 3.178.181 5.37 0 2.19 0 3.91-.18 5.254-.186 1.377-.573 2.469-1.43 3.327-.86.858-1.951 1.245-3.328 1.43-1.343.181-3.064.181-5.255.181s-4.026 0-5.369-.18c-1.377-.186-2.469-.573-3.327-1.43-.858-.86-1.245-1.951-1.43-3.328-.181-1.343-.181-3.064-.181-5.255s0-4.026.18-5.369c.186-1.377.573-2.469 1.43-3.327.86-.858 1.951-1.245 3.328-1.43 1.343-.181 3.178-.181 5.37-.181"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M5.5 7a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2h-1a1 1 0 0 1-1-1m5 0a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2h-6a1 1 0 0 1-1-1m-5 5a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2h-1a1 1 0 0 1-1-1m5 0a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2h-6a1 1 0 0 1-1-1m-5 5a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2h-1a1 1 0 0 1-1-1m5 0a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2h-6a1 1 0 0 1-1-1"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "analytics-02-bulk":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity=".3"
              d="M12.057 1.75c2.19 0 3.912 0 5.255.18 1.377.186 2.469.573 3.327 1.43.858.86 1.245 1.951 1.43 3.328.181 1.343.181 3.064.181 5.255v.114c0 2.19 0 3.912-.18 5.255-.186 1.377-.573 2.469-1.43 3.327-.86.858-1.951 1.245-3.328 1.43-1.343.181-3.064.181-5.255.181h-.114c-2.19 0-3.912 0-5.255-.18-1.377-.186-2.469-.573-3.327-1.43-.858-.86-1.245-1.951-1.43-3.328-.181-1.343-.181-3.064-.181-5.255v-.114c0-2.19 0-3.912.18-5.255.186-1.377.573-2.469 1.43-3.327.86-.858 1.951-1.245 3.328-1.43 1.343-.181 3.064-.181 5.255-.181z"
              fill={iconFillColor}
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7 12.25a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-1.5 0v-4a.75.75 0 0 1 .75-.75m5-6a.75.75 0 0 1 .75.75v10a.75.75 0 0 1-1.5 0V7a.75.75 0 0 1 .75-.75m5 4a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-1.5 0v-6a.75.75 0 0 1 .75-.75"
              fill={iconFillColor}
            />
          </svg>
        </div>
      );

    case "reply":
      return (
        <div className={parentClass} style={parentStyles}>
          <svg
            width="17"
            height="17"
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.792 6.021h-.354V3.327a.493.493 0 0 0-.855-.336L2.366 7.532a.9.9 0 0 0 0 1.228l4.217 4.54a.493.493 0 0 0 .854-.335v-2.694c3.935 0 6.059 2.845 6.594 3.672a.48.48 0 0 0 .4.224.444.444 0 0 0 .444-.445v-.618a7.083 7.083 0 0 0-7.083-7.083Z"
              stroke={iconStrokeColor}
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    default:
      return (
        <>
          {typeof feather.icons[icon as feather.FeatherIconNames] !==
          "undefined" ? (
            <>
              <div
                className={parentClass}
                style={parentStyles}
                id={`id_${randomId}`}
                dangerouslySetInnerHTML={{
                  __html: feather.icons[icon as feather.FeatherIconNames].toSvg(
                    {
                      class: className,
                      color: fIconColor,
                      width: iconWidth,
                      height: iconHeight,
                      stroke: iconStrokeColor,
                      fill: iconFillColor,
                      style: iconStyle,
                      strokeWidth: iconStrokeWidth,
                    },
                  ),
                }}
              />
            </>
          ) : null}
        </>
      );
  }
};

export default FeatherIcon;
