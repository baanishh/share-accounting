"use client";

import { formatNumber } from "@/lib/functions";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { useId } from "react";

export default function DashboardCards({
  title = "title",
  Value = "500000",
  trend = "up",
  percentage = "12.5",
  chartData,
  color = "emerald",
}: {
  title?: string | undefined;
  Value?: string | undefined;
  trend?: string | undefined;
  percentage?: string | undefined;
  chartData?: { value: number }[] | undefined;
  color?: string;
}) {
  const formattedPercentage = `${trend === "up" ? "+" : "-"}${percentage}%`;
  const gradientId = useId();

  const colorMap: Record<string, string> = {
    emerald: "#10b981",
    blue: "#3b82f6",
    orange: "#f97316",
    red: "#ef4444",
  };
  const themeColor = colorMap[color] || "#d1d5db";

  return (
    <div className="bg-white rounded-xl p-2.5 border border-gray-200 w-full transition-transform hover:-translate-y-1 hover:shadow-lg duration-300">
      <div className="flex flex-col gap-1 pl-5">
        <h3 className="text-base tracking-wider text-gray-600">{title}</h3>
        <p className="text-3xl tracking-wider font-bold text-gray-900">
          {formatNumber(Value)}
        </p>
        <div className="flex items-center gap-1">
          <svg
            className={`w-3 h-3 ${
              trend === "down" ? "rotate-180 text-red-500" : "text-emerald-500"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
          <span
            className={`text-sm ${
              trend === "up" ? "text-green-600" : "text-red-600"
            }`}
          >
            {formattedPercentage}
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full mt-1">
        <ResponsiveContainer width="100%" height={96}>
          <AreaChart data={chartData ?? []} margin={{ top: 5 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={themeColor} stopOpacity={0.4} />
                <stop offset="95%" stopColor={themeColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="value"
              stroke={themeColor}
              strokeWidth={3}
              fill={`url(#${gradientId})`}
              fillOpacity={1}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
