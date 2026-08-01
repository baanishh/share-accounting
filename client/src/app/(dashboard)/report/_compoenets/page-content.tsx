"use client";

import { useCallback, useEffect, useState } from "react";
import { getData } from "@/services/api";
import { downloadPdf } from "@/utils/download-pdf";
import FeatherIcon from "@/assets/feather-icon";

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab =
  | "tenants"
  | "properties"
  | "units"
  | "contracts"
  | "payments"
  | "invoices";

interface StatCard {
  label: string;
  value: string | number;
  accent?: string;
}

interface ReportStats {
  cards: StatCard[];
  breakdown: { label: string; value: number; color: string }[];
  topList: { name: string; value: string }[];
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return n.toLocaleString("en-AE", { minimumFractionDigits: 0 });
}

function fmtAed(n: number) {
  return `AED ${n.toLocaleString("en-AE", { minimumFractionDigits: 0 })}`;
}

const TAB_LIST: { key: Tab; label: string }[] = [
  { key: "tenants", label: "Tenants" },
  { key: "properties", label: "Properties" },
  { key: "units", label: "Units" },
  { key: "contracts", label: "Contracts" },
  { key: "payments", label: "Payments" },
  { key: "invoices", label: "Invoices" },
];

const EXPORT_ENDPOINTS: Record<Tab, string> = {
  tenants: "admin/tenants/download",
  properties: "admin/properties/download",
  units: "admin/units/download",
  contracts: "admin/contracts/download",
  payments: "admin/payments/download",
  invoices: "admin/invoices/download",
};

// ─── Sparkline ────────────────────────────────────────────────────────────────

function Sparkline({ data, color }: { data: number[]; color: string }) {
  if (!data.length) return null;
  const max = Math.max(...data, 1);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80;
  const h = 28;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg width={w} height={h} className="opacity-70">
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Donut ────────────────────────────────────────────────────────────────────

function DonutChart({
  data,
}: {
  data: { label: string; value: number; color: string }[];
}) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  let offset = 0;
  const r = 28;
  const circ = 2 * Math.PI * r;

  return (
    <div className="flex items-center gap-4">
      <svg width={70} height={70} viewBox="0 0 70 70">
        {data.map((d, i) => {
          const pct = d.value / total;
          const dash = pct * circ;
          const gap = circ - dash;
          const rotation = offset * 360 - 90;
          offset += pct;
          return (
            <circle
              key={i}
              cx="35"
              cy="35"
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth="10"
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={0}
              style={{
                transform: `rotate(${rotation}deg)`,
                transformOrigin: "35px 35px",
              }}
            />
          );
        })}
      </svg>
      <div className="flex flex-col gap-1">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: d.color }}
            />
            <span className="text-[11px] text-slate-500">{d.label}</span>
            <span className="text-[11px] font-semibold text-slate-700 ml-1">
              {Math.round((d.value / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── StatCard ─────────────────────────────────────────────────────────────────

function StatCardUI({ card, spark }: { card: StatCard; spark: number[] }) {
  return (
    <div className="bg-white rounded-2xl px-5 py-4 flex flex-col gap-2 shadow-sm border border-slate-100 flex-1 min-w-[140px]">
      <span className="text-[11px] font-medium text-slate-400 tracking-wide uppercase">
        {card.label}
      </span>
      <span className="text-2xl font-bold text-slate-800 leading-none">
        {card.value}
      </span>
      <Sparkline data={spark} color={card.accent || "#4d74b3"} />
    </div>
  );
}

// ─── Mock data builder (replace with real API) ────────────────────────────────

function buildMockStats(tab: Tab, from: string, to: string): ReportStats {
  switch (tab) {
    case "tenants":
      return {
        cards: [
          { label: "Total Tenants", value: "142", accent: "#4d74b3" },
          { label: "Active", value: "128", accent: "#22c55e" },
          { label: "New This Period", value: "14", accent: "#f59e0b" },
          { label: "Avg Rent", value: "AED 2,840", accent: "#8b5cf6" },
        ],
        breakdown: [
          { label: "Active", value: 128, color: "#22c55e" },
          { label: "Expiring", value: 9, color: "#f59e0b" },
          { label: "Expired", value: 5, color: "#ef4444" },
        ],
        topList: [
          { name: "Ahmed Al Mansoori", value: "MW4-01" },
          { name: "Sara Mohammed", value: "MW4-02" },
          { name: "John Mathew", value: "MW4-05" },
          { name: "Riya Patel", value: "MW3-11" },
          { name: "Ali Hassan", value: "MW2-03" },
        ],
      };
    case "properties":
      return {
        cards: [
          { label: "Total Properties", value: "18", accent: "#4d74b3" },
          { label: "Occupied", value: "14", accent: "#22c55e" },
          { label: "Vacant", value: "4", accent: "#ef4444" },
          { label: "Occupancy", value: "77%", accent: "#8b5cf6" },
        ],
        breakdown: [
          { label: "Occupied", value: 14, color: "#4d74b3" },
          { label: "Vacant", value: 4, color: "#e2e8f0" },
        ],
        topList: [
          { name: "MW4 Labour Camp", value: "32 units" },
          { name: "Studio Block A", value: "12 units" },
          { name: "Villa Complex 1", value: "8 units" },
          { name: "Flat Block B", value: "20 units" },
          { name: "MW3 Labour Camp", value: "28 units" },
        ],
      };
    case "units":
      return {
        cards: [
          { label: "Total Units", value: "320", accent: "#4d74b3" },
          { label: "Occupied", value: "287", accent: "#22c55e" },
          { label: "Vacant", value: "33", accent: "#ef4444" },
          { label: "Avg Capacity", value: "4.2", accent: "#f59e0b" },
        ],
        breakdown: [
          { label: "Occupied", value: 287, color: "#22c55e" },
          { label: "Vacant", value: 33, color: "#e2e8f0" },
        ],
        topList: [
          { name: "MW4-01", value: "8 / 8" },
          { name: "MW4-02", value: "6 / 8" },
          { name: "MW3-11", value: "4 / 4" },
          { name: "Studio-A1", value: "1 / 1" },
          { name: "MW2-03", value: "7 / 8" },
        ],
      };
    case "contracts":
      return {
        cards: [
          { label: "Total Contracts", value: "142", accent: "#4d74b3" },
          { label: "Active", value: "128", accent: "#22c55e" },
          { label: "Expiring Soon", value: "9", accent: "#f59e0b" },
          { label: "Expired", value: "5", accent: "#ef4444" },
        ],
        breakdown: [
          { label: "Active", value: 128, color: "#22c55e" },
          { label: "Expiring", value: 9, color: "#f59e0b" },
          { label: "Expired", value: 5, color: "#ef4444" },
        ],
        topList: [
          { name: "Ahmed Al Mansoori", value: "Ends 31 Aug 2025" },
          { name: "Sara Mohammed", value: "Ends 14 Jan 2026" },
          { name: "John Mathew", value: "Ends 28 Feb 2026" },
          { name: "Ali Hassan", value: "Ends 10 Mar 2026" },
          { name: "Riya Patel", value: "Ends 09 Jun 2025" },
        ],
      };
    case "payments":
      return {
        cards: [
          { label: "Collected", value: "AED 182,400", accent: "#22c55e" },
          { label: "Pending", value: "AED 24,800", accent: "#f59e0b" },
          { label: "Overdue", value: "AED 8,200", accent: "#ef4444" },
          { label: "This Month", value: "AED 31,200", accent: "#4d74b3" },
        ],
        breakdown: [
          { label: "Collected", value: 182400, color: "#22c55e" },
          { label: "Pending", value: 24800, color: "#f59e0b" },
          { label: "Overdue", value: 8200, color: "#ef4444" },
        ],
        topList: [
          { name: "Ahmed Al Mansoori", value: "AED 3,200" },
          { name: "Sara Mohammed", value: "AED 2,840" },
          { name: "Ali Hassan", value: "AED 4,100" },
          { name: "John Mathew", value: "AED 2,600" },
          { name: "Riya Patel", value: "AED 1,900" },
        ],
      };
    case "invoices":
      return {
        cards: [
          { label: "Total Invoices", value: "142", accent: "#4d74b3" },
          { label: "Paid", value: "128", accent: "#22c55e" },
          { label: "Unpaid", value: "14", accent: "#ef4444" },
          { label: "Total Value", value: "AED 403,200", accent: "#8b5cf6" },
        ],
        breakdown: [
          { label: "Paid", value: 128, color: "#22c55e" },
          { label: "Unpaid", value: 14, color: "#ef4444" },
        ],
        topList: [
          { name: "INV-0041", value: "AED 12,400" },
          { name: "INV-0039", value: "AED 8,200" },
          { name: "INV-0038", value: "AED 6,800" },
          { name: "INV-0037", value: "AED 5,400" },
          { name: "INV-0036", value: "AED 4,900" },
        ],
      };
  }
}

const SPARK_SEED: Record<Tab, number[]> = {
  tenants: [80, 95, 88, 102, 110, 118, 122, 128, 133, 142],
  properties: [10, 12, 13, 14, 15, 15, 16, 17, 17, 18],
  units: [200, 220, 240, 255, 265, 270, 278, 283, 285, 287],
  contracts: [80, 95, 100, 108, 115, 120, 124, 128, 130, 128],
  payments: [
    12000, 18000, 14000, 22000, 26000, 20000, 28000, 31000, 29000, 31200,
  ],
  invoices: [80, 90, 95, 100, 108, 115, 120, 124, 128, 128],
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ReportPage() {
  const today = new Date();
  const firstOfYear = `${today.getFullYear()}-01-01`;
  const todayStr = today.toISOString().split("T")[0];

  const [activeTab, setActiveTab] = useState<Tab>("tenants");
  const [from, setFrom] = useState(firstOfYear);
  const [to, setTo] = useState(todayStr);
  const [stats, setStats] = useState<ReportStats>(
    buildMockStats("tenants", firstOfYear, todayStr),
  );
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);

  const loadStats = useCallback(async (tab: Tab, f: string, t: string) => {
    setLoading(true);
    try {
      // Replace with real API call per tab
      // const res = await getData(`/admin/report/${tab}`, { from: f, to: t });
      // if (res?.success) setStats(res.data);
      // else setStats(buildMockStats(tab, f, t));
      setStats(buildMockStats(tab, f, t));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats(activeTab, from, to);
  }, [activeTab, from, to, loadStats]);

  const handleExport = async () => {
    setExporting(true);
    try {
      await downloadPdf(
        EXPORT_ENDPOINTS[activeTab],
        { from, to, sort_by: "createdAt", sort_order: "DESC" },
        `${activeTab}_report_${from}_${to}.xlsx`,
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-6">
      {/* ── Top bar ── */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <h1 className="text-3xl font-bold text-main-text flex items-center gap-3">
          Report
        </h1>

        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="text-sm border border-slate-200 rounded-xl px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <span className="text-slate-400 text-sm">to</span>
        <input
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="text-sm border border-slate-200 rounded-xl px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />

        <button
          onClick={handleExport}
          disabled={exporting}
          className="ml-auto flex items-center gap-2 bg-logoblue hover:bg-blue-800 disabled:opacity-60 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
        >
          {exporting ? (
            <FeatherIcon
              icon="theme-loader"
              iconStrokeColor="#fff"
              iconHeight={16}
              iconWidth={16}
            />
          ) : (
            <FeatherIcon
              icon="download"
              iconStrokeColor="#fff"
              iconHeight={16}
              iconWidth={16}
            />
          )}
          Export {activeTab}
        </button>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm border border-slate-100 mb-6 overflow-x-auto">
        {TAB_LIST.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`flex-1 min-w-[80px] text-sm font-semibold px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeTab === t.key
                ? "bg-logoblue text-white shadow-sm"
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Content ── */}
      {loading ? (
        <div className="flex items-center justify-center h-48">
          <span className="w-8 h-8 border-2 border-blue-700 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Stat cards */}
          <div className="flex flex-wrap gap-3">
            {stats.cards.map((card, i) => (
              <StatCardUI
                key={i}
                card={card}
                spark={SPARK_SEED[activeTab].map((v, j) =>
                  Math.round(v * (0.8 + Math.sin(i + j) * 0.2)),
                )}
              />
            ))}
          </div>

          {/* Breakdown + Top list */}
          <div className="flex flex-wrap gap-4">
            {/* Donut breakdown */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col gap-3 flex-1 min-w-[220px]">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                Breakdown
              </span>
              <DonutChart data={stats.breakdown} />
            </div>

            {/* Top 5 list */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col gap-3 flex-1 min-w-[220px]">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                {activeTab === "invoices"
                  ? "Top Invoices"
                  : activeTab === "payments"
                    ? "Top Payments"
                    : activeTab === "properties"
                      ? "Properties"
                      : activeTab === "units"
                        ? "Top Units"
                        : activeTab === "contracts"
                          ? "Expiring Soon"
                          : "Recent Tenants"}
              </span>
              <div className="flex flex-col gap-2">
                {stats.topList.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-1.5 border-b border-slate-50 last:border-0"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-sm text-slate-700 font-medium">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-sm text-slate-500 font-semibold">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
