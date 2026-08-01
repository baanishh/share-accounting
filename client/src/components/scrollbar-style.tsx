"use client";

import { theme_primary_color } from "@/hooks";
import React from "react";

interface ScrollbarStyleProps {
  primaryColor: string;
}

const ScrollbarStyle: React.FC<ScrollbarStyleProps> = ({
  primaryColor = theme_primary_color,
}) => {
  return (
    <style jsx global>{`
      ::-webkit-scrollbar {
        width: 8px;
      }
      ::-webkit-scrollbar-track {
        background: #f1f1f1;
      }
      ::-webkit-scrollbar-thumb {
        background: ${primaryColor};
        border-radius: 4px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: ${primaryColor}cc;
      }
    `}</style>
  );
};

export default ScrollbarStyle;
