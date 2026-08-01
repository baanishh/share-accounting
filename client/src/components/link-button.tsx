import React, {
  CSSProperties,
  HTMLAttributeAnchorTarget,
  ReactNode,
} from "react";

import Link from "next/link";

export default function LinkButton({
  href,
  startContent,
  endContent,
  children,
  className = "",
  onClick,
  target,
  buttonStyle = {},
}: {
  href?: string;
  startContent?: ReactNode;
  endContent?: ReactNode;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
  target?: HTMLAttributeAnchorTarget | undefined;
  buttonStyle?: CSSProperties;
}) {
  const wrapperClass = `px-[16px] gap-[8px] min-w-[10px] text-sm leading-sm font-degular-semibold tracking-wider h-[40px] text-white ${className}`;

  return href ? (
    <Link
      className={wrapperClass}
      href={href}
      target={target}
      rel="noreferrer"
      style={buttonStyle}
    >
      {startContent}
      {children}
      {endContent}
    </Link>
  ) : (
    <button className={wrapperClass} onClick={onClick} style={buttonStyle}>
      {startContent}
      {children}
      {endContent}
    </button>
  );
}
