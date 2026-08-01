"use client";

import FeatherIcon from "@/assets/feather-icon";
import { useRouter } from "next/navigation";
import Button from "./button";

export default function TitleBlock({
  title = `Title`,
  subtitle = `Sub Titlte`,
  titleClass,
  subtitleClass,
  count,
  backBtn = false,
  showEndButton = false,
  endButtonContent = "Log Out",
  endBtnClassname,
  endBtnFun,
}: {
  title?: string | undefined;
  subtitle?: string | undefined;
  titleClass?: string | undefined;
  subtitleClass?: string | undefined;
  count?: number | undefined;
  backBtn?: boolean | undefined;
  showEndButton?: boolean | undefined;
  endButtonContent?: string | undefined;
  endBtnClassname?: string | undefined;
  endBtnFun?: () => void | undefined;
}) {
  const router = useRouter();
  return (
    <div className="flex items-center gap-4 w-full">
      {backBtn ? (
        <button
          onClick={() => router.back()}
          className="flex justify-center items-center bg-white border border-gray-200 shadow-sm text-cblack! hover:bg-gray-50 active:scale-95 transition-all py-4 px-4 rounded-xl"
        >
          <FeatherIcon icon="arrow-left" iconStrokeColor="currentColor" />
        </button>
      ) : null}
      <div className="flex flex-col">
        <p
          className={`text-4xl font-bold text-main-text flex items-center gap-3 ${titleClass}`}
        >
          {title}
          {/* {count ? (
            <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-sm font-semibold bg-logoblue text-white dark:text-white mt-2">
              {count}
            </span>
          ) : null} */}
        </p>
        <p className={`text-[#111827] mt-1 ${subtitleClass}`}>{subtitle}</p>
      </div>
      {showEndButton && (
        <Button
          onClick={() => endBtnFun?.()}
          showToolTip={true}
          tooltipContent={"Please save changes before downloading"}
          className={`flex items-center gap-2 bg-red-400 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-red-300 transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-sm ml-auto ${endBtnClassname}`}
        >
          {endButtonContent}
        </Button>
      )}
    </div>
  );
}
