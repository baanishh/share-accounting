import { addMonths, format } from "date-fns";

interface GeneratePaymentsInput {
  contractId: string;
  startDate: Date;
  endDate: Date;
  rentAmount: number | string;
  paymentFrequency: number | string;
  vatEnabled: boolean | number | string;
  vatMode?: "upfront" | "installment";
  adminFee?: number | string;
  securityDeposit?: number | string;
}

function calculateTotalMonths(startDate: Date | string, endDate: Date | string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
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
  }

  if (months >= 12) {
    years += Math.floor(months / 12);
    months = months % 12;
  }

  return years * 12 + months;
}

export function generatePaymentRecord(input: GeneratePaymentsInput) {
  const { contractId, startDate, endDate, vatMode = "upfront" } = input;

  const adminFee = Number(input.adminFee || 0);
  const securityDeposit = Number(input.securityDeposit || 0);

  const rentAmount = Number(input.rentAmount);
  const paymentFrequency = Number(input.paymentFrequency);
  const vatEnabled =
    input.vatEnabled === true ||
    input.vatEnabled === 1 ||
    input.vatEnabled === "1";

  console.log(vatEnabled, "vat");

  const totalMonths = calculateTotalMonths(startDate, endDate);

  const baseMonths = Math.floor(totalMonths / paymentFrequency);
  const extraMonths = totalMonths % paymentFrequency;

  const totalAmount = +rentAmount.toFixed(2);
  const vatAmount = vatEnabled ? +((totalAmount + adminFee) * 0.05).toFixed(2) : 0;
  const grandTotal = +(
    totalAmount +
    vatAmount +
    adminFee +
    securityDeposit
  ).toFixed(2);

  const unitPricePerMonth = totalAmount / totalMonths;

  const installments = [];
  let current = new Date(startDate);

  for (let i = 0; i < paymentFrequency; i++) {
    const months = i < extraMonths ? baseMonths + 1 : baseMonths;

    const periodStart = new Date(current);
    const periodEnd = addMonths(current, months);

    // Each installment covers its proportional share of the total rent
    const installmentBaseAmount = +(unitPricePerMonth * months).toFixed(2);

    let installmentVat = 0;
    let installmentTotal = installmentBaseAmount;

    if (vatEnabled) {
      if (vatMode === "installment") {
        installmentVat = +(vatAmount / paymentFrequency).toFixed(2);
        installmentTotal = +(installmentBaseAmount + installmentVat).toFixed(2);
      } else if (vatMode === "upfront" && i === 0) {
        installmentVat = vatAmount;
        installmentTotal = +(installmentBaseAmount + vatAmount).toFixed(2);
      }
    }

    installments.push({
      periodLabel: `${format(periodStart, "MMM yyyy")} - ${format(
        addMonths(periodStart, months - 1),
        "MMM yyyy",
      )}`,
      amount: installmentBaseAmount,
      vatAmount: installmentVat || undefined,
      totalAmount: installmentTotal,
      dueDate: periodStart,
      status: i === 0 ? ("1" as const) : ("0" as const),
      paidDate: i === 0 ? periodStart : undefined,
    });

    current = periodEnd;
  }

  return {
    contract: contractId,
    totalAmount,
    vatAmount: vatEnabled ? vatAmount : undefined,
    grandTotal,
    vatEnabled,
    vatMode: vatEnabled ? vatMode : undefined,
    installments,
  };
}
