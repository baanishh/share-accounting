"use client";

import { useState } from "react";
import {
  TextInputBox,
  DropDownInput,
  DatePicker,
  CommonModal,
} from "@/components";
import { useRouter } from "next/navigation";
import { PropertyCardProps } from "./property-select-page";
import { TenantCardProps } from "./tenant-select-page";
import { getData } from "@/services/api";
import { JsonDataType } from "@/types";
import FeatherIcon from "@/assets/feather-icon";
import { formatAmount } from "@/lib/functions";

// ── Types ─────────────────────────────────────────────────────────────────────

type PaymentSchedule = "full" | "1" | "2" | "12" | "3" | "4" | "6" | "9";
type VatMode = "upfront" | "installment";

interface ContractFormData {
  security_deposit: string;
  total_rent_amount: string;
  vat_enabled: boolean;
  vat_mode: VatMode;
  payment_frequency: PaymentSchedule;
  remarks: string;
  admin_fee: string;
}

interface EMIRow {
  label: string;
  date: string;
  amount: string;
  hasVat?: boolean;
}

interface Props {
  propertyDetails: PropertyCardProps | null;
  tenantDetails: TenantCardProps | null;
  setTab: React.Dispatch<
    React.SetStateAction<"tenant" | "property" | "units" | "form">
  >;
  pageFormData: {
    tenanatId: string;
    propertyId: string;
    unitIds: (string | number)[];
  };
}

// ── Constants ─────────────────────────────────────────────────────────────────

const SCHEDULE_OPTIONS = [
  { key: "full", label: "Full Payement" },
  { key: "1", label: "Monthly" },
  { key: "12", label: "Yearly" },
  { key: "2", label: "2 Months" },
  { key: "3", label: "3 Months" },
  { key: "4", label: "4 Months" },
  { key: "6", label: "6 Months" },
  { key: "9", label: "9 Months" },
];

const FACILITY_OPTIONS = [
  { key: "0", label: "Bunk Bed" },
  { key: "1", label: "Mattress" },
  { key: "2", label: "Pillow" },
  { key: "3", label: "Bedsheet" },
  { key: "4", label: "Gas and Stove" },
];

const VAT_MODES: { key: VatMode; label: string; desc: string }[] = [
  {
    key: "upfront",
    label: "Upfront VAT",
    desc: "VAT added to the first payment",
  },
  {
    key: "installment",
    label: "Installment VAT",
    desc: "VAT divided across all installments",
  },
];

const INITIAL_FORM: ContractFormData = {
  security_deposit: "",
  total_rent_amount: "",
  vat_enabled: false,
  vat_mode: "upfront",
  payment_frequency: "1",
  remarks: "",
  admin_fee: "",
};

const calculateTotalMonths = (startDate: string, endDate: string): number => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (isNaN(start.getTime()) || isNaN(end.getTime()) || end <= start) return 0;
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  if (days >= 26) {
    months += 1;
    days = 0;
  }

  if (months >= 12) {
    years += Math.floor(months / 12);
    months = months % 12;
  }

  return years * 12 + months;
};

let cachedCanvasCtx: CanvasRenderingContext2D | null = null;
const getCanvasContext = (): CanvasRenderingContext2D | null => {
  if (typeof window === "undefined") return null;
  if (cachedCanvasCtx) return cachedCanvasCtx;
  const canvas = document.createElement("canvas");
  cachedCanvasCtx = canvas.getContext("2d");
  return cachedCanvasCtx;
};

const validateRemarks = (value: string): { isValid: boolean; lineCount: number } => {
  if (!value) return { isValid: true, lineCount: 0 };
  const words = value.replace(/\s+/g, " ").trim().split(" ");
  const lines: string[] = [];
  let currentLine = "";

  const ctx = getCanvasContext();
  const measureWidth = (text: string): number => {
    if (!ctx) return 0;
    ctx.font = "bold 8px Helvetica, Arial, sans-serif";
    return ctx.measureText(text).width;
  };

  for (const word of words) {
    if (!word) continue;
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const maxW = lines.length === 0 ? 375 : 455;
    const w = measureWidth(testLine);

    if (w > maxW && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) {
    lines.push(currentLine);
  }

  return {
    isValid: lines.length <= 4,
    lineCount: lines.length,
  };
};

// ── Component ─────────────────────────────────────────────────────────────────

export default function ContractDetailsForm({
  propertyDetails,
  tenantDetails,
  pageFormData,
  setTab,
}: Props) {
  const router = useRouter();
  const [formData, setFormData] = useState<ContractFormData>(INITIAL_FORM);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [depositManual, setDepositManual] = useState(false);
  const [adminFeeManual, setAdminFeeManual] = useState(false);
  const [showFacilities, setShowFacilities] = useState(false);
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loader, setLoader] = useState(false);

  // ── Derived values ──────────────────────────────────────────────

  const baseRent = parseFloat(formData.total_rent_amount) || 0;
  const suggestedDeposit = baseRent ? (baseRent * 0.05).toFixed(2) : null;
  const depositValue = depositManual
    ? formData.security_deposit
    : (suggestedDeposit ?? "");
  const adminFeeValue = adminFeeManual
    ? formData.admin_fee
    : (suggestedDeposit ?? "");
  const adminFee = parseFloat(adminFeeValue) || 0;
  const vatAmount =
    formData.vat_enabled && baseRent
      ? ((baseRent + adminFee) * 0.05).toFixed(2)
      : null;
  const totalWithVat =
    formData.vat_enabled && baseRent
      ? (baseRent + parseFloat(vatAmount || "0")).toFixed(2)
      : null;
  const depositPct =
    baseRent > 0
      ? parseFloat(
          (((parseFloat(depositValue) || 0) / baseRent) * 100).toFixed(2),
        )
      : 0;
  const adminFeePct =
    baseRent > 0
      ? parseFloat(
          (((parseFloat(adminFeeValue) || 0) / baseRent) * 100).toFixed(2),
        )
      : 0;
  const vatPct =
    baseRent > 0 && formData.vat_enabled
      ? parseFloat(
          (((parseFloat(vatAmount || "0") / (baseRent + adminFee)) * 100).toFixed(2)),
        )
      : 5;
  const scheduleLabel =
    SCHEDULE_OPTIONS.find((o) => o.key === formData.payment_frequency)?.label ??
    "";

  // ── Handlers ────────────────────────────────────────────────────
  const set = (key: keyof ContractFormData, val: unknown) =>
    setFormData((p) => ({ ...p, [key]: val }));

  const clearErr = (key: string) => setFormErrors((p) => ({ ...p, [key]: "" }));

  const toggleFacility = (key: string) =>
    setSelectedFacilities((p) =>
      p.includes(key) ? p.filter((k) => k !== key) : [...p, key],
    );

  // ── EMI calculation ─────────────────────────────────────────────
  const calculateEMIs = (): EMIRow[] => {
    if (!baseRent || !dateRange.start || !dateRange.end) return [];
    const start = new Date(dateRange.start);
    const end = new Date(dateRange.end);
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || end <= start)
      return [];

    const vatValue = formData.vat_enabled ? (baseRent + adminFee) * 0.05 : 0;
    const localeFmt = (d: Date, opts: Intl.DateTimeFormatOptions) =>
      d.toLocaleDateString("en-AE", opts);

    let rows: EMIRow[] = [];

    if (formData.payment_frequency === "full") {
      rows = [
        {
          label: "Full Payment",
          date: localeFmt(start, {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          amount: baseRent.toFixed(2),
        },
      ];
    } else if (formData.payment_frequency === "1") {
      const months = calculateTotalMonths(dateRange.start, dateRange.end);
      if (months <= 0) return [];
      const per = baseRent / months;
      rows = Array.from({ length: months }, (_, i) => {
        const d = new Date(start);
        d.setMonth(start.getMonth() + i);
        return {
          label: `Month ${i + 1}`,
          date: localeFmt(d, {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          amount: per.toFixed(2),
        };
      });
    } else if (formData.payment_frequency === "12") {
      const years = end.getFullYear() - start.getFullYear() + 1;
      if (years <= 0) return [];
      const per = baseRent / years;
      rows = Array.from({ length: years }, (_, i) => {
        const d = new Date(start);
        d.setFullYear(start.getFullYear() + i);
        return {
          label: `Year ${i + 1}`,
          date: localeFmt(d, { month: "short", year: "numeric" }),
          amount: per.toFixed(2),
        };
      });
    } else {
      const count = parseInt(formData.payment_frequency);
      if (isNaN(count) || count <= 0) return [];
      const per = baseRent / count;
      const intervalMs = (end.getTime() - start.getTime()) / (count - 1 || 1);
      rows = Array.from({ length: count }, (_, i) => {
        const d = new Date(
          start.getTime() + (count === 1 ? 0 : i * intervalMs),
        );
        return {
          label: `Installment ${i + 1}`,
          date: localeFmt(d, {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          amount: per.toFixed(2),
        };
      });
    }

    if (formData.vat_enabled && vatValue > 0) {
      if (formData.vat_mode === "upfront") {
        rows[0] = {
          ...rows[0],
          amount: (parseFloat(rows[0].amount) + vatValue).toFixed(2),
          hasVat: true,
        };
      } else {
        const perRow = vatValue / rows.length;
        rows = rows.map((r) => ({
          ...r,
          amount: (parseFloat(r.amount) + perRow).toFixed(2),
          hasVat: true,
        }));
      }
    }
    return rows;
  };

  const emis = calculateEMIs();
  const emiTotal = emis.reduce((s, e) => s + parseFloat(e.amount), 0);

  // ── Submit ──────────────────────────────────────────────────────
  const handleSubmit = async () => {
    const status = validateRemarks(formData.remarks);
    if (!status.isValid) {
      setFormErrors((p) => ({
        ...p,
        remarks: `Remarks exceed the maximum space allowed on the contract PDF (maximum 4 lines). Currently using ${status.lineCount} lines.`,
      }));
      return;
    }
    setLoader(true);
    const payload: JsonDataType = {
      full_name: tenantDetails?.name || "",
      email: tenantDetails?.email || "",
      phone_number: tenantDetails?.phone || "",
      address: tenantDetails?.address || "",
      tenant_id: pageFormData.tenanatId,
      property_id: pageFormData.propertyId,
      units: pageFormData.unitIds.map((id) => ({ unit_id: String(id) })),
      security_deposit: depositValue,
      admin_fee: adminFeeValue,
      rent_amount: formData.total_rent_amount,
      vat_enabled: formData.vat_enabled ? "1" : "0",
      vat_mode: formData.vat_mode,
      payment_frequency:
        formData.payment_frequency === "1"
          ? String(calculateTotalMonths(dateRange.start, dateRange.end))
          : formData.payment_frequency === "full"
            ? "1"
            : formData.payment_frequency,
      remarks: formData.remarks,
      start_date: dateRange.start,
      end_date: dateRange.end,
      facilities: selectedFacilities,
    };
    const result = await getData("/admin/contract/create", payload);
    if (!result.success && result.errors) setFormErrors(result.errors);
    else if (result.success) {
      setFormErrors({});
      setIsModalOpen(true);
      setTimeout(() => {
        router.push("/contract");
      }, 2000);
    }
    setLoader(false);
  };

  // ── Render ──────────────────────────────────────────────────────
  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6">
        {/* Property Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="bg-linear-to-r from-slate-800 to-slate-700 px-6 py-4">
            <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Property Summary
            </p>
          </div>
          <div className="px-6 py-5 flex flex-wrap gap-x-8 gap-y-3">
            {[
              ["Property Name", propertyDetails?.name],
              ["Location", propertyDetails?.address],
              ["Owner", propertyDetails?.owner],
              ["Total Units", pageFormData.unitIds.length || null],
              ["Tenant", tenantDetails?.name],
            ].map(([label, value]) => (
              <div key={String(label)} className="min-w-[120px]">
                <p className="text-xs text-slate-400 font-medium">{label}</p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">
                  {value || "—"}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contract Form */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-800">
              Contract Details
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Enter financial terms for this tenancy contract
            </p>
          </div>

          <div className="px-6 py-6 flex flex-col gap-6">
            {/* Date Range + Total Rent — same row */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-[280px]">
                <DatePicker
                  label="Contract Date"
                  selectedDates={dateRange}
                  onChange={(d) => setDateRange({ start: d.start, end: d.end })}
                  errorElementId="error-dates"
                  error={formErrors.start_date || formErrors.end_date}
                  description="Select contract start and end dates"
                />
              </div>
              <div className="flex-1 min-w-[280px]">
                <TextInputBox
                  type="number"
                  label="Total Rent Amount (AED)"
                  value={formData.total_rent_amount}
                  isRequired
                  onChangeValue={(v) => {
                    set("total_rent_amount", v);
                    clearErr("rent_amount");
                    setDepositManual(false);
                    setAdminFeeManual(false);
                  }}
                  error={formErrors.rent_amount}
                  description="Total rental amount agreed for the contract in AED."
                />
              </div>
            </div>

            {/* Security Deposit + Admin Fee — same row */}
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[280px] flex flex-col gap-1">
                <TextInputBox
                  type="number"
                  label="Security Deposit (AED)"
                  value={depositValue}
                  isRequired
                  onChangeValue={(v) => {
                    setDepositManual(true);
                    set("security_deposit", v);
                    clearErr("security_deposit");
                  }}
                  error={formErrors.security_deposit}
                  description="Refundable security amount from tenant."
                />
                {suggestedDeposit && (
                  <p className="text-xs text-slate-400 pl-1">
                    {depositPct}% of rent ={" "}
                    <span className="font-semibold text-amber-600">
                      AED {depositValue || "0"}
                    </span>
                  </p>
                )}
              </div>

              <div className="flex-1 min-w-[280px] flex flex-col gap-1">
                <TextInputBox
                  type="number"
                  label="Admin Fee (AED)"
                  value={adminFeeValue}
                  isRequired
                  onChangeValue={(v) => {
                    setAdminFeeManual(true);
                    set("admin_fee", v);
                    clearErr("admin_fee");
                  }}
                  error={formErrors.admin_fee}
                  description="Administrative fee for contract setup."
                />
                {suggestedDeposit && (
                  <p className="text-xs text-slate-400 pl-1">
                    {adminFeePct}% of rent ={" "}
                    <span className="font-semibold text-amber-600">
                      AED {adminFeeValue || "0"}
                    </span>
                  </p>
                )}
              </div>
            </div>

            {/* VAT */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-100">
              <input
                id="vat-checkbox"
                type="checkbox"
                checked={formData.vat_enabled}
                onChange={(e) => set("vat_enabled", e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-amber-500 cursor-pointer"
              />
              <div className="flex-1 flex flex-col gap-3">
                <div>
                  <label
                    htmlFor="vat-checkbox"
                    className="text-sm font-semibold text-slate-700 cursor-pointer"
                  >
                    VAT Applicable ({vatPct}%)
                  </label>
                  {vatAmount && (
                    <div className="mt-1.5 flex flex-wrap gap-4 text-xs text-slate-500">
                      <span>
                        VAT Amount:{" "}
                        <span className="font-semibold text-amber-600">
                          AED {vatAmount}
                        </span>
                      </span>
                      <span>
                        Total incl. VAT:{" "}
                        <span className="font-semibold text-slate-800">
                          AED {totalWithVat}
                        </span>
                      </span>
                    </div>
                  )}
                </div>
                {formData.vat_enabled && (
                  <div className="flex flex-wrap gap-2">
                    {VAT_MODES.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => set("vat_mode", opt.key)}
                        className={[
                          "flex-1 min-w-[140px] flex flex-col items-start text-left px-4 py-3 rounded-xl border text-sm transition-all",
                          formData.vat_mode === opt.key
                            ? "border-amber-400 bg-amber-100 text-amber-800"
                            : "border-slate-200 bg-white text-slate-600 hover:border-slate-300",
                        ].join(" ")}
                      >
                        <span className="font-semibold">{opt.label}</span>
                        <span className="text-xs mt-0.5 opacity-70">
                          {opt.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Payment Schedule */}
            <DropDownInput
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
              errorElementId="error-payment-schedule"
              isRequired
              options={SCHEDULE_OPTIONS}
              selectedKey={formData.payment_frequency}
              label="Payment Schedule"
              onChange={(v) => set("payment_frequency", v as PaymentSchedule)}
            />

            {/* EMI Table */}
            {emis.length > 0 && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Payment Schedule Breakdown
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {scheduleLabel} · {emis.length} payment
                      {emis.length > 1 ? "s" : ""}
                      {formData.vat_enabled
                        ? ` · VAT ${formData.vat_mode === "upfront" ? "on first payment" : "split across all"}`
                        : ""}
                    </p>
                  </div>
                  <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1.5 rounded-full font-semibold">
                    AED {formatAmount(emiTotal)}
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  {/* Head — hidden below sm */}
                  <div className="hidden sm:flex bg-slate-50 border-b border-slate-200 px-4 py-2.5 gap-2">
                    {["#", "Period", "Due Date", "Amount"].map((h, i) => (
                      <span
                        key={h}
                        className={`text-xs font-semibold text-slate-400 uppercase tracking-wide ${i === 0 ? "w-6" : i === 3 ? "flex-1 text-right" : "flex-1"}`}
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                    {emis.map((emi, i) => {
                      const showVat =
                        emi.hasVat &&
                        (formData.vat_mode === "installment" || i === 0);
                      return (
                        <div key={i}>
                          {/* Desktop */}
                          <div className="hidden sm:flex items-center px-4 py-3 gap-2 hover:bg-slate-50 transition-colors">
                            <span className="w-6 text-xs font-bold text-slate-400">
                              {i + 1}
                            </span>
                            <span className="flex-1 text-sm text-slate-700 font-medium flex items-center gap-2">
                              {emi.label}
                              {showVat && (
                                <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-medium">
                                  +VAT
                                </span>
                              )}
                            </span>
                            <span className="flex-1 text-sm text-slate-500">
                              {emi.date}
                            </span>
                            <span className="flex-1 text-sm font-semibold text-slate-800 text-right">
                              {formatAmount(parseFloat(emi.amount))}
                            </span>
                          </div>
                          {/* Mobile */}
                          <div className="sm:hidden flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition-colors">
                            <div className="flex items-center gap-3">
                              <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 text-xs font-bold flex items-center justify-center shrink-0">
                                {i + 1}
                              </span>
                              <div>
                                <p className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
                                  {emi.label}
                                  {showVat && (
                                    <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-medium">
                                      +VAT
                                    </span>
                                  )}
                                </p>
                                <p className="text-xs text-slate-400 mt-0.5">
                                  {emi.date}
                                </p>
                              </div>
                            </div>
                            <span className="text-sm font-bold text-slate-800 ml-2 shrink-0">
                              AED {formatAmount(parseFloat(emi.amount))}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between px-4 py-3 bg-slate-800">
                    <span className="text-sm font-semibold text-slate-300">
                      Total Payable
                    </span>
                    <span className="text-sm font-bold text-white">
                      AED {formatAmount(emiTotal)}
                    </span>
                  </div>
                </div>

                {/* Summary pills */}
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                    Per payment:{" "}
                    <span className="font-semibold text-slate-800">
                      AED {formatAmount(emiTotal / emis.length)}
                    </span>
                  </span>
                  {dateRange.start && dateRange.end && (
                    <span className="inline-flex items-center gap-1.5 text-xs bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                      <span className="font-semibold text-slate-800">
                        {dateRange.start} → {dateRange.end}
                      </span>
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Facilities */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <p className="text-sm font-bold text-slate-800 flex items-center gap-2">
                    Additional Facilities
                    {selectedFacilities.length > 0 && (
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-800 text-white text-xs font-bold">
                        {selectedFacilities.length}
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Included items in this contract
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowFacilities((p) => !p);
                    if (showFacilities) setSelectedFacilities([]);
                  }}
                  className={[
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border",
                    showFacilities
                      ? "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200"
                      : "bg-slate-800 text-white border-slate-800 hover:bg-slate-700",
                  ].join(" ")}
                >
                  <FeatherIcon
                    icon={
                      showFacilities ? "facilities-cross" : "facilities-plus"
                    }
                    iconWidth={13}
                    iconHeight={13}
                  />
                  {showFacilities ? "Remove" : "Add Facilities"}
                </button>
              </div>

              {showFacilities && (
                <div className="flex flex-wrap gap-2">
                  {FACILITY_OPTIONS.map((opt) => {
                    const selected = selectedFacilities.includes(opt.key);
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => toggleFacility(opt.key)}
                        className={[
                          "flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all",
                          selected
                            ? "border-slate-700 bg-slate-800 text-white"
                            : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all",
                            selected
                              ? "bg-white border-white"
                              : "border-slate-300",
                          ].join(" ")}
                        >
                          {selected && (
                            <svg
                              className="w-2.5 h-2.5 text-slate-800"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </span>
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {selectedFacilities.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {selectedFacilities.map((key) => (
                    <span
                      key={key}
                      className="inline-flex items-center gap-1 text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full font-medium"
                    >
                      {FACILITY_OPTIONS.find((o) => o.key === key)?.label}
                      <button
                        type="button"
                        onClick={() => toggleFacility(key)}
                        className="text-slate-400 hover:text-slate-600 ml-0.5"
                      >
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Remarks */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700">
                Remarks / Description{" "}
                <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <textarea
                rows={4}
                value={formData.remarks}
                onChange={(e) => {
                  set("remarks", e.target.value);
                  const status = validateRemarks(e.target.value);
                  if (status.isValid) {
                    clearErr("remarks");
                  }
                }}
                placeholder="Add any additional notes or terms for this contract..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-100 resize-none transition-colors"
              />
              <div className="flex justify-between items-center px-1">
                <div>
                  {formErrors.remarks ? (
                    <p className="text-xs text-rose-500 font-medium">
                      {formErrors.remarks}
                    </p>
                  ) : (
                    formData.remarks && (
                      <p
                        className={`text-xs font-medium ${
                          validateRemarks(formData.remarks).isValid
                            ? "text-slate-400"
                            : "text-rose-500"
                        }`}
                      >
                        {validateRemarks(formData.remarks).isValid
                          ? `Observations fit: ${validateRemarks(formData.remarks).lineCount}/4 lines used`
                          : `Exceeds PDF limit: ${validateRemarks(formData.remarks).lineCount}/4 lines used`}
                      </p>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setTab("property")}
              className="text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loader}
              className="inline-flex items-center gap-2 rounded-xl bg-logoblue px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-600  active:scale-95 transition-all shadow-sm"
            >
              {loader ? (
                <FeatherIcon icon="theme-loader" iconStrokeColor="#fff" />
              ) : (
                <FeatherIcon icon="create-contract-tick" />
              )}
              Create Contract
            </button>
          </div>

          {/* Success Modal */}
          <CommonModal
            isOpen={isModalOpen}
            onOpenChange={setIsModalOpen}
            hideCloseButton={true}
            headerIconClass="hidden"
            modalBody={
              <div className="py-6 text-center flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-800">
                  Contract Created Successfully
                </h3>
                <p className="text-sm text-slate-500">
                  The contract has been saved successfully.
                </p>
              </div>
            }
            modalFooter={<></>}
          />
        </div>
      </div>
    </div>
  );
}
