"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import FeatherIcon from "@/assets/feather-icon";
import { getData } from "@/services/api";
import { useToast } from "@/components/toast";
import Button from "@/components/button";
import { downloadPdf } from "@/utils/download-pdf";

// ─── Types ────────────────────────────────────────────────────────────────────

interface MainItem {
  description: string;
  units: number;
  unitPrice: number;
  periodMonths: number;
  amount: number;
}

interface PaymentRow {
  sl: number;
  details: string;
  date: string;
  rentSd: number;
  vatPct: number | null;
  vatAmount?: number;
  total: number;
  status: 0 | 1 | 2;
  balance: number;
}

interface InvoiceState {
  paymentId: string;
  invNumber: string;
  invoiceDate: string;
  clientName: string;
  mainItem: MainItem;
  securityDepositAmt: number;
  adminFee: number;
  vatAmount: number;
  vatEnabled: boolean;
  payments: PaymentRow[];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function amountToWords(n: number): string {
  if (n === 0) return "Zero Dirham and No Fils";
  const ones = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];
  const tens = [
    "",
    "",
    "Twenty",
    "Thirty",
    "Forty",
    "Fifty",
    "Sixty",
    "Seventy",
    "Eighty",
    "Ninety",
  ];
  const chunk = (num: number): string => {
    if (num === 0) return "";
    if (num < 20) return ones[num];
    if (num < 100)
      return (
        tens[Math.floor(num / 10)] + (num % 10 ? " " + ones[num % 10] : "")
      );
    return (
      ones[Math.floor(num / 100)] +
      " Hundred" +
      (num % 100 ? " " + chunk(num % 100) : "")
    );
  };
  const intPart = Math.floor(n);
  const fils = Math.round((n - intPart) * 100);
  let words =
    intPart >= 1000 ? chunk(Math.floor(intPart / 1000)) + " Thousand " : "";
  words += chunk(intPart % 1000);
  words = words.trim() + " Dirham";
  words += fils > 0 ? ` and ${chunk(fils)} Fils` : " and No Fils";
  return words;
}

function fmt(n: number) {
  return n.toLocaleString("en-AE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function parseNum(v: string) {
  return parseFloat(v.replace(/,/g, "")) || 0;
}

// ─── Status config ────────────────────────────────────────────────────────────

const STATUS_MAP = {
  0: {
    label: "Pending",
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    border: "border-yellow-300",
  },
  1: {
    label: "Paid",
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-300",
  },
  2: {
    label: "Overdue",
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-300",
  },
} as const;

// ─── StatusDropdown ───────────────────────────────────────────────────────────

function StatusDropdown({
  status,
  onChange,
  isDisabled = false,
}: {
  status: 0 | 1 | 2;
  onChange: (s: 0 | 1 | 2) => void;
  isDisabled?: boolean;
}) {
  const cfg = STATUS_MAP[status];
  return (
    <div className="relative w-full">
      <select
        value={status}
        onChange={(e) => onChange(Number(e.target.value) as 0 | 1 | 2)}
        disabled={isDisabled}
        className={`w-full appearance-none text-xs font-semibold px-2 py-1 pr-6 rounded border cursor-pointer
          ${cfg.bg} ${cfg.text} ${cfg.border} focus:outline-none focus:ring-1 focus:ring-blue-400`}
      >
        <option value={0}>🟡 Pending</option>
        <option value={1}>🟢 Paid</option>
        <option value={2}>🔴 Overdue</option>
      </select>
      <svg
        className={`pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 ${cfg.text}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </div>
  );
}

// ─── EditableCell ─────────────────────────────────────────────────────────────

function EditableCell({
  value,
  onCommit,
  className = "",
  align = "right",
  multiline = false,
  isEditable = true,
}: {
  value: string;
  onCommit: (v: string) => void;
  className?: string;
  align?: "left" | "center" | "right";
  multiline?: boolean;
  isEditable?: boolean;
}) {
  const alignCls =
    align === "right"
      ? "text-right"
      : align === "center"
        ? "text-center"
        : "text-left";
  const base = `w-full bg-transparent focus:bg-blue-50 focus:outline-none focus:ring-1 focus:ring-blue-400 rounded px-1 py-0.5 text-gray-900 ${!isEditable ? "pointer-events-none" : ""} ${alignCls} ${className}`;
  if (multiline)
    return (
      <textarea
        key={value}
        defaultValue={value}
        onBlur={(e) => onCommit(e.target.value)}
        rows={3}
        className={`${base} resize-none`}
      />
    );
  return (
    <input
      key={value}
      type="text"
      defaultValue={value}
      onBlur={(e) => onCommit(e.target.value)}
      onKeyDown={(e) =>
        e.key === "Enter" && (e.target as HTMLInputElement).blur()
      }
      className={base}
    />
  );
}

// ─── Empty/loading state ──────────────────────────────────────────────────────

const emptyInvoice = (): InvoiceState => ({
  paymentId: "",
  invNumber: "",
  invoiceDate: "",
  clientName: "",
  mainItem: {
    description: "",
    units: 1,
    unitPrice: 0,
    periodMonths: 1,
    amount: 0,
  },
  securityDepositAmt: 0,
  adminFee: 0,
  vatAmount: 0,
  vatEnabled: false,
  payments: [],
});

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function InvoicePage({ ctrId }: { ctrId: string }) {
  const router = useRouter();
  const [inv, setInv] = useState<InvoiceState>(emptyInvoice);
  const [downloading, setDownloading] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [vatMode, setVatMode] = useState<string>("");
  const { showToast } = useToast();

  useEffect(() => {
    (async () => {
      const invoiceData = await getData("/admin/payment/single", {
        contract_id: ctrId,
      });
      const payementData = invoiceData?.data;
      const c = payementData?.contract;
      if (!c) return;

      const startDateFmt = new Date(c.startDate).toLocaleDateString("en-GB");
      const sdDateFmt = c.securityDepositDate
        ? new Date(c.securityDepositDate).toLocaleDateString("en-GB")
        : startDateFmt;
      const afDateFmt = c.adminFeeDate
        ? new Date(c.adminFeeDate).toLocaleDateString("en-GB")
        : startDateFmt;

      const rawInvoiceDate = payementData.invoiceDate || payementData.createdAt;
      const invoiceDateFmt = new Date(rawInvoiceDate)
        .toLocaleDateString("en-GB")
        .replace(/\//g, ".");
      const vatEnabled = c.vatEnabled === 1;
      setVatMode(c.vatMode);

      const payments: PaymentRow[] = [
        {
          sl: 1,
          details: "SECURITY DEPOSIT",
          date: sdDateFmt,
          rentSd: c.securityDeposit || 0,
          vatPct: null,
          total: c.securityDeposit || 0,
          status: Number(c.securityDepositStatus || 1) as 0 | 1 | 2,
          balance: c.securityDepositBalance || 0,
        },
        {
          sl: 2,
          details: "ADMIN FEE",
          date: afDateFmt,
          rentSd: c.adminFee || 0,
          vatPct: null,
          total: c.adminFee || 0,
          status: Number(c.adminFeeStatus || 1) as 0 | 1 | 2,
          balance: c.adminFeeBalance || 0,
        },
        ...(payementData.installments ?? []).map(
          (
            inst: {
              periodLabel: string;
              amount: number;
              vatAmount?: number;
              totalAmount: number;
              dueDate: string;
              paidDate?: string;
              status: string;
              balance?: number;
            },
            i: number,
          ) => ({
            sl: i + 3,
            details: (() => {
              const suffix = vatEnabled && inst.vatAmount ? " + VAT" : "";
              if (c.paymentFrequency === "upfront") {
                return `1st Payment${suffix}`;
              }
              const ordinals = [
                "1st",
                "2nd",
                "3rd",
                "4th",
                "5th",
                "6th",
                "7th",
                "8th",
                "9th",
                "10th",
                "11th",
                "12th",
              ];
              return `${ordinals[i] ?? `${i + 1}th`} Payment${suffix}`;
            })(),
            date: new Date(inst.paidDate || inst.dueDate).toLocaleDateString(
              "en-GB",
            ),
            rentSd: inst.amount,
            vatPct: vatEnabled ? 5 : null,
            vatAmount: inst.vatAmount || 0,
            total: inst.totalAmount,
            status: Number(inst.status) as 0 | 1 | 2,
            balance: inst.balance || 0,
          }),
        ),
      ];

      setInv({
        paymentId: payementData._id,
        invNumber: payementData._id.slice(-8).toUpperCase(),
        invoiceDate: invoiceDateFmt,
        clientName: c.tenant?.fullName ?? "",
        mainItem: {
          description: c.description,
          units: c.units?.length || 1,
          unitPrice: c.unitPrice / (c.units?.length || 1),
          periodMonths: parseInt(c.paymentFrequency) || 1,
          amount: c.totalAmount,
        },
        securityDepositAmt: c.securityDeposit,
        adminFee: c.adminFee,
        vatAmount: c.vatAmount ?? 0,
        vatEnabled,
        payments,
      });
    })();
  }, [ctrId]);

  // ── Derived totals ─────────────────────────────────────────────────────────
  const grandTotal =
    inv.mainItem.amount +
    inv.securityDepositAmt +
    inv.adminFee +
    (inv.vatEnabled ? inv.vatAmount : 0);

  const paymentGrandTotal = inv.payments.reduce((s, r) => s + r.total, 0);
  const balanceGrandTotal = inv.payments.reduce(
    (s, r) => s + (r.balance || 0),
    0,
  );
  const vatPctCalc =
    inv.vatEnabled && inv.mainItem.amount > 0
      ? parseFloat(((inv.vatAmount / inv.mainItem.amount) * 100).toFixed(2))
      : 5;
  const sdPctCalc =
    inv.mainItem.amount > 0
      ? parseFloat(
          ((inv.securityDepositAmt / inv.mainItem.amount) * 100).toFixed(2),
        )
      : 0;

  // ── Updaters ───────────────────────────────────────────────────────────────
  const updateMain = useCallback(
    <K extends keyof MainItem>(key: K, val: MainItem[K]) => {
      setInv((p) => {
        const m = { ...p.mainItem, [key]: val };
        if (["unitPrice", "units", "periodMonths"].includes(key as string))
          m.amount = m.unitPrice * m.units * m.periodMonths;
        return { ...p, mainItem: m };
      });
    },
    [],
  );

  const updateRow = useCallback(
    (idx: number, patch: Partial<PaymentRow>) => {
      setIsDirty(true);
      setInv((p) => {
        const nextPayments = p.payments.map((r, i) => {
          if (i !== idx) return r;
          const u = { ...r, ...patch };
          if (
            patch.rentSd !== undefined ||
            patch.vatAmount !== undefined ||
            patch.vatPct !== undefined
          ) {
            if (vatMode === "upfront") {
              u.total = u.rentSd + (u.vatAmount || 0);
            } else {
              u.total = u.rentSd + (u.vatPct ? (u.rentSd * u.vatPct) / 100 : 0);
            }
          }
          return u;
        });

        const nextState = { ...p, payments: nextPayments };
        if (idx === 0 && patch.rentSd !== undefined) {
          nextState.securityDepositAmt = patch.rentSd;
        }
        if (idx === 1 && patch.rentSd !== undefined) {
          nextState.adminFee = patch.rentSd;
        }
        return nextState;
      });
    },
    [vatMode],
  );

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadPdf(
        "admin/payment/invoice-pdf",
        { payment_id: inv.paymentId },
        "invoice.pdf",
      );
    } finally {
      setDownloading(false);
    }
  };

  const handleSave = async () => {
    const sdDate = inv.payments[0]?.date.split("/").reverse().join("-");
    const afDate = inv.payments[1]?.date.split("/").reverse().join("-");

    const invoiceDateFormatted = inv.invoiceDate.includes(".")
      ? inv.invoiceDate.split(".").reverse().join("-")
      : inv.invoiceDate.split("/").reverse().join("-");

    const payload = {
      contract_id: ctrId,
      invoice_date: invoiceDateFormatted,
      security_deposit: inv.securityDepositAmt,
      security_deposit_date: sdDate,
      security_deposit_status: String(inv.payments[0]?.status || 1),
      security_deposit_balance: inv.payments[0]?.balance || 0,
      admin_fee: inv.adminFee,
      admin_fee_date: afDate,
      admin_fee_status: String(inv.payments[1]?.status || 1),
      admin_fee_balance: inv.payments[1]?.balance || 0,
      installment_dates: inv.payments
        .filter((r) => r.sl >= 3)
        .map((r, i) => ({
          index: i,
          date: r.date.split("/").reverse().join("-"),
          status: String(r.status),
          balance: r.balance,
        })),
    };

    const res = await getData("/admin/contract/edit", payload);

    showToast({
      type: res?.success ? "success" : "error",
      title: res?.success ? "Success" : "Error",
      message:
        res?.message ||
        (res?.success ? "Updated successfully" : "Update failed"),
      duration: 4000,
    });

    if (res?.success) setIsDirty(false);
  };

  // ── Shared cell classes ────────────────────────────────────────────────────
  const th =
    "border border-gray-600 px-2 py-1.5 text-center font-bold text-gray-800 text-xs bg-white";
  const td =
    "border border-gray-600 text-gray-900 px-2 py-1 text-xs text-center";

  return (
    <div className="min-h-screen py-4 px-2 sm:py-8 sm:px-4">
      {/* Toolbar */}
      <div className="max-w-4xl mx-auto mb-3 flex items-center justify-between gap-2">
        <button
          onClick={() => router.back()}
          className="flex justify-center items-center text-white p-3 shadow-md bg-logoblue rounded-xl border border-gray-100"
        >
          <FeatherIcon icon="arrow-left" iconStrokeColor="#fff" />
        </button>
        <div className="flex justify-center items-center gap-1.5">
          {isDirty && (
            <Button
              onClick={handleSave}
              className="flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-green-700 transition-colors shadow-sm"
            >
              Save Changes
            </Button>
          )}
          <Button
            onClick={handleDownload}
            isDisable={downloading || isDirty}
            showToolTip={true}
            tooltipContent={"Please save changes before downloading"}
            className={`flex items-center gap-2 bg-logoblue text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-sm`}
          >
            {downloading ? (
              <>
                <FeatherIcon
                  icon="theme-loader"
                  iconHeight={16}
                  iconWidth={16}
                  iconStrokeColor="#fff"
                />
                Preparing…
              </>
            ) : (
              <>
                Download
                <FeatherIcon icon="download" iconHeight={16} iconWidth={16} />
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Invoice Paper */}
      <div className="max-w-4xl mx-auto bg-white shadow-lg border border-gray-200 p-4 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-5">
          <div className="min-w-0">
            <p className="text-lg sm:text-2xl font-bold text-blue-800">
              Grand falcon
            </p>
            <p className="text-xs sm:text-sm text-blue-700 font-medium mt-0.5">
              Real Estate Management L.L.C.
            </p>
          </div>
          <div className="flex flex-col items-center shrink-0">
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={70}
              height={30}
              priority
            />
            <p className="text-xs sm:text-sm font-bold tracking-[0.15em] text-blue-900 mt-1">
              INVOICE
            </p>
          </div>
          <div className="text-right min-w-0" dir="rtl">
            <p className="text-base sm:text-xl font-bold text-blue-800">
              جراند فالكون
            </p>
            <p className="text-xs sm:text-sm text-blue-700 mt-0.5">
              لإدارة العـقـارات ذ.م.م
            </p>
          </div>
        </div>

        {/* INV / Date */}
        <div className="flex justify-end mb-4">
          <div className="text-xs space-y-1 w-56">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-800 shrink-0">INV# :</span>
              <span className="border border-gray-500 flex-1 px-1">
                <EditableCell
                  value={inv.invNumber}
                  onCommit={(v) => setInv((p) => ({ ...p, invNumber: v }))}
                  align="center"
                  className="font-semibold"
                />
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-800 shrink-0">DATE:</span>
              <EditableCell
                value={inv.invoiceDate}
                onCommit={(v) => {
                  setInv((p) => ({ ...p, invoiceDate: v }));
                  setIsDirty(true);
                }}
                align="left"
                className="font-semibold flex-1"
              />
            </div>
          </div>
        </div>

        {/* Client */}
        <div className="flex items-baseline gap-2 mb-5">
          <span className="font-bold text-gray-800 text-sm shrink-0">M/S.</span>
          <EditableCell
            value={inv.clientName}
            onCommit={(v) => setInv((p) => ({ ...p, clientName: v }))}
            align="left"
            className="font-bold text-gray-900 text-sm uppercase tracking-wide"
          />
        </div>

        {/* ── Main Items Table ── */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse" style={{ minWidth: 560 }}>
            <colgroup>
              <col style={{ width: "5%" }} />
              <col style={{ width: "34%" }} />
              <col style={{ width: "10%" }} />
              <col style={{ width: "15%" }} />
              <col style={{ width: "10%" }} />
              <col style={{ width: "26%" }} />
            </colgroup>
            <thead>
              <tr>
                {[
                  "SL #",
                  "Description",
                  "No.of Units",
                  "Unit Price (AED)",
                  "Period (Months)",
                  "Amount (AED)",
                ].map((h) => (
                  <th key={h} className={th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Main rent row */}
              <tr>
                <td className={`${td} text-center font-bold`}>1</td>
                <td className={`${td} font-bold`}>
                  <EditableCell
                    value={inv.mainItem.description}
                    onCommit={(v) => updateMain("description", v)}
                    align="center"
                    multiline
                    isEditable={false}
                  />
                </td>
                <td className={`${td} text-center font-bold`}>
                  <EditableCell
                    value={String(inv.mainItem.units)}
                    onCommit={(v) => updateMain("units", parseInt(v) || 1)}
                    align="center"
                    isEditable={false}
                  />
                </td>
                <td className={`${td} font-bold`}>
                  <EditableCell
                    value={fmt(inv.mainItem.unitPrice)}
                    onCommit={(v) => updateMain("unitPrice", parseNum(v))}
                    align="center"
                    isEditable={false}
                  />
                </td>
                <td className={`${td} text-center font-bold`}>
                  <EditableCell
                    value={String(inv.mainItem.periodMonths)}
                    onCommit={(v) =>
                      updateMain("periodMonths", parseInt(v) || 1)
                    }
                    align="center"
                    isEditable={false}
                  />
                </td>
                <td className={`${td} font-bold`}>
                  <EditableCell
                    value={fmt(inv.mainItem.amount)}
                    onCommit={(v) => updateMain("amount", parseNum(v))}
                    align="center"
                    isEditable={false}
                  />
                </td>
              </tr>

              {/* Security Deposit */}
              <tr>
                <td
                  colSpan={5}
                  className={`${td} text-center font-bold uppercase tracking-wide`}
                >
                  SECURITY DEPOSIT@{sdPctCalc}%
                </td>
                <td className={`${td} font-bold`}>
                  <EditableCell
                    value={fmt(inv.securityDepositAmt)}
                    onCommit={(v) =>
                      setInv((p) => ({ ...p, securityDepositAmt: parseNum(v) }))
                    }
                    align="center"
                    isEditable={false}
                  />
                </td>
              </tr>

              {/* VAT row */}
              {inv.vatEnabled && (
                <tr>
                  <td
                    colSpan={5}
                    className={`${td} text-center font-bold uppercase tracking-wide`}
                  >
                    VAT
                  </td>
                  <td className={`${td} font-bold`}>
                    <EditableCell
                      value={fmt(inv.vatAmount)}
                      onCommit={(v) =>
                        setInv((p) => ({ ...p, vatAmount: parseNum(v) }))
                      }
                      align="center"
                      isEditable={false}
                    />
                  </td>
                </tr>
              )}

              {/* Admin Fee */}
              <tr>
                <td
                  colSpan={5}
                  className={`${td} text-center font-bold uppercase tracking-wide`}
                >
                  ADMIN FEE
                </td>
                <td className={`${td} font-bold`}>
                  <EditableCell
                    value={fmt(inv.adminFee)}
                    onCommit={(v) =>
                      setInv((p) => ({ ...p, adminFee: parseNum(v) }))
                    }
                    align="center"
                    isEditable={false}
                  />
                </td>
              </tr>

              {/* Total */}
              <tr>
                <td className={`${td} font-bold uppercase`}>TOTAL AED</td>
                <td
                  colSpan={4}
                  className={`${td} text-center font-bold text-blue-800 italic`}
                >
                  {amountToWords(grandTotal)}
                </td>
                <td className={`${td} font-bold text-center whitespace-nowrap`}>
                  {fmt(grandTotal)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="h-6" />

        {/* ── Payment Details Table ── */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse" style={{ minWidth: 520 }}>
            <colgroup>
              <col style={{ width: "4%" }} />
              <col style={{ width: "22%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "10%" }} />
              {inv.vatEnabled && <col style={{ width: "10%" }} />}
              <col style={{ width: "12%" }} />
              <col style={{ width: "12%" }} />
            </colgroup>
            <thead>
              <tr>
                <th
                  colSpan={inv.vatEnabled ? 8 : 7}
                  className={`${th} tracking-widest text-sm`}
                >
                  PAYMENT DETAILS
                </th>
              </tr>
              <tr>
                {[
                  "SL#",
                  "DETAILS",
                  "DATE",
                  "RENT/SD",
                  "BALANCE",
                  ...(inv.vatEnabled ? ["VAT"] : []),
                  "TOTAL",
                  "STATUS",
                ].map((h) => (
                  <th key={h} className={th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {inv.payments.map((row, idx) => (
                <tr key={idx}>
                  <td className={`${td} text-center font-semibold`}>
                    {row.sl}
                  </td>
                  <td className={`${td} text-center font-bold uppercase`}>
                    {row.details}
                  </td>
                  <td className={`${td} text-center`}>
                    <EditableCell
                      value={row.date}
                      onCommit={(v) => updateRow(idx, { date: v })}
                      align="center"
                    />
                  </td>
                  <td className={td}>
                    {row.sl <= 2 ? (
                      <EditableCell
                        value={row.rentSd > 0 ? fmt(row.rentSd) : "0"}
                        onCommit={(v) =>
                          updateRow(idx, { rentSd: parseNum(v) })
                        }
                        align="center"
                      />
                    ) : row.rentSd > 0 ? (
                      fmt(row.rentSd)
                    ) : (
                      ""
                    )}
                  </td>
                  <td className={`${td} text-center`}>
                    <EditableCell
                      value={row.balance > 0 ? fmt(row.balance) : "0"}
                      onCommit={(v) => updateRow(idx, { balance: parseNum(v) })}
                      align="center"
                    />
                  </td>
                  {inv.vatEnabled && (
                    <td className={`${td} text-center`}>
                      {row.vatPct !== null ? (
                        <span className="whitespace-nowrap">
                          {vatMode === "upfront"
                            ? fmt(row.vatAmount || 0)
                            : fmt((row.rentSd * row.vatPct) / 100)}
                        </span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                  )}
                  <td className={`${td} font-semibold`}>
                    {row.total > 0 ? fmt(row.total) : ""}
                  </td>
                  <td className={`${td} text-center`}>
                    <StatusDropdown
                      status={row.status}
                      onChange={(s) => updateRow(idx, { status: s })}
                      isDisabled={row.sl <= 2}
                    />
                  </td>
                </tr>
              ))}

              {/* Grand Total row */}
              <tr>
                <td
                  colSpan={2}
                  className={`${td} text-center font-bold text-blue-800 uppercase tracking-wide`}
                >
                  GRAND TOTAL
                </td>
                <td className={td} />
                {/* DATE */}
                <td className={`${td} font-bold text-center whitespace-nowrap`}>
                  {fmt(paymentGrandTotal)}
                </td>
                {/* RENT/SD */}
                <td className={`${td} font-bold text-center whitespace-nowrap`}>
                  {fmt(balanceGrandTotal)}
                </td>
                {/* BALANCE */}
                {inv.vatEnabled && (
                  <td className={`${td} text-center font-bold`}>-</td>
                )}
                {/* VAT */}
                <td className={`${td} font-bold text-center whitespace-nowrap`}>
                  {fmt(paymentGrandTotal)}
                </td>
                {/* TOTAL */}
                <td className={td} />
                {/* STATUS */}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
