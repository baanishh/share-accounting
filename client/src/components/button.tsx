import React, { CSSProperties, ReactNode } from "react";

import { Button as NUIButton, Tooltip } from "@heroui/react";

import FeatherIcon from "@/assets/feather-icon";

export type OverlayPlacement =
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top-start"
  | "top-end"
  | "bottom-start"
  | "bottom-end"
  | "left-start"
  | "left-end"
  | "right-start"
  | "right-end";

export default function Button({
  onClick,
  startContent,
  endContent,
  children,
  className = "",
  disableAnimation = false,
  showLoader = false,
  loaderSize = 16,
  loaderColor = "#FFFFFF",
  isDisable = false,
  buttonStyle = {},
  tooltipContent,
  tooltipPlacement = "top",
  showToolTip = false,
  dataTestId = "button",
}: {
  onClick: () => void;
  startContent?: ReactNode;
  endContent?: ReactNode;
  children?: ReactNode;
  className?: string;
  disableAnimation?: boolean;
  showLoader?: boolean | undefined;
  loaderSize?: number | undefined;
  loaderColor?: string | undefined;
  isDisable?: boolean | undefined;
  buttonStyle?: CSSProperties | undefined;
  tooltipContent?: string | undefined;
  tooltipPlacement?: OverlayPlacement;
  showToolTip?: boolean;
  dataTestId?: string | undefined;
}) {
  const EndContent = () => {
    return (
      <>
        {endContent}
        {showLoader && (
          <FeatherIcon
            icon={"theme-loader"}
            iconWidth={loaderSize}
            iconHeight={loaderSize}
            iconFillColor={loaderColor}
          />
        )}
      </>
    );
  };
  return (
    <Tooltip
      content={tooltipContent}
      placement={tooltipPlacement}
      hidden={!showToolTip}
      classNames={{
        base: "text-black-800",
      }}
      disableAnimation={true}
      delay={100}
      closeDelay={0}
    >
      <NUIButton
        startContent={startContent}
        endContent={<EndContent />}
        disableAnimation={disableAnimation}
        className={`px-4 gap-2 min-w-2.5 text-sm font-degular-semibold leading-sm tracking-wider h-[40px] text-white bg-theme-green ${className}`}
        onPress={onClick}
        disabled={showLoader}
        isDisabled={isDisable}
        style={buttonStyle}
        data-test-id={dataTestId}
      >
        {children}
      </NUIButton>
    </Tooltip>
  );
}
