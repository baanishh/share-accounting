"use client";

import FeatherIcon from "@/assets/feather-icon";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function TitleHeader({
  saveButtonText = `Save`,
}: {
  saveButtonText?: string;
}) {
  const router = useRouter();
  return (
    <div className="flex justify-between items-center pt-2">
      <div className="flex items-center justify-center gap-2.5">
        <button
          onClick={() => router.back()}
          className="flex items-center justify-center w-[40px] h-[40px] rounded-lg bg-white border border-gray-200 shadow-sm text-cblack! hover:bg-gray-50 active:scale-95 transition-all"
        >
          <ChevronLeft className="w-5 h-5 text-cblack!" />
        </button>
        <p className="text-2xl font-semibold text-gray-900">Back</p>
      </div>
      <button className="max-w-[100px] h-[40px] w-full rounded-lg shadow-lg font-semibold text-gray-900 bg-white flex items-center justify-center gap-2">
        <FeatherIcon
          icon="save-note"
          iconWidth={15}
          iconHeight={15}
          iconFillColor="#000000"
        />
        {saveButtonText}
      </button>
    </div>
  );
}
