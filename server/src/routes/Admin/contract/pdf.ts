import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import * as fs from "fs";
import * as path from "path";
import mongoose from "mongoose";
import Repository from "../../../database/repository";
import { toWords } from "number-to-words";

const TEMPLATE_PATH =
  process.env.CONTRACT_PDF_TEMPLATE ??
  path.resolve(process.cwd(), "src/assets/tenancy_contract_blank.pdf");

const PAGE_W = 595.2;
const PAGE_H = 841.68;

const FIELDS: Record<string, [number, number, number]> = {
  date: [139.2, 775.0, 9],
  contractNo: [139.2, 760.0, 9],
  landlordName: [139.2, 744.5, 9],
  tenantName: [139.2, 730.5, 9],
  subjectOfTenancy: [139.2, 717.0, 9],
  startDate: [460.0, 683.5, 9],
  endDate: [80.0, 683.5, 9],
  periodOfTenancy: [139.2, 703.5, 9],
  rentAmount: [139.2, 672.0, 9],
  paymentFrequency: [139.2, 656.5, 9],
  observations: [115.0, 170.0, 8],
};

function convertAmountToWords(amount: number): string {
  const words = toWords(amount);
  return words.charAt(0).toUpperCase() + words.slice(1) + " Only";
}

function formatDate(value?: string | Date): string {
  if (!value) return "";

  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d.getTime())) return "";

  return `${String(d.getDate()).padStart(2, "0")}/${String(
    d.getMonth() + 1,
  ).padStart(2, "0")}/${d.getFullYear()}`;
}

function calculatePeriodDetails(
  startDate: Date | string,
  endDate: Date | string,
) {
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
    days = 0;
  }

  if (months >= 12) {
    years += Math.floor(months / 12);
    months = months % 12;
  }

  const parts: string[] = [];

  if (years > 0) parts.push(`${years} ${years === 1 ? "Year" : "Years"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "Month" : "Months"}`);
  if (days > 0) parts.push(`${days} ${days === 1 ? "Day" : "Days"}`);

  return {
    text: parts.length ? parts.join(", ") : "0 Days",
    totalMonths: years * 12 + months,
  };
}

function formatRent(
  rentPerUnit: number,
  unitCount: number,
  months: number,
  vatEnabled: number,
  adminFee: number = 0,
): string {
  const totalRent = rentPerUnit * unitCount * months;

  const words = convertAmountToWords(totalRent);

  if (vatEnabled) {
    const vat = +((totalRent + adminFee) * 0.05).toFixed(2);
    const grandTotal = +(totalRent + vat).toFixed(2);

    return `Dhs.${rentPerUnit} x ${unitCount} Unit x ${months} Month = Dhs.${totalRent} (${words}) + VAT`;
  }

  return `Dhs.${rentPerUnit} x ${unitCount} Unit x ${months} Month = Dhs.${totalRent} (${words})`;
}

export async function generateContractPdf(
  contractId: string,
  landlordName: string = "M/S. GRAND FALCON REAL ESTATE MANAGEMENT- L.L.C - O.P.C",
): Promise<Buffer> {
  const contract = await Repository.contractRepo.getSingleContract({
    _id: new mongoose.Types.ObjectId(contractId),
  });

  if (!contract) {
    throw new Error(`Contract not found: ${contractId}`);
  }

  const unitCount = (contract.units as any[])?.length || 1;
  const unitLabels = `Units ${unitCount}`;

  const property = contract.property as any;
  const tenant = contract.tenant as any;

  const subjectOfTenancy = [
    property?.propertyName,
    property?.location,
    unitLabels,
  ]
    .filter(Boolean)
    .join(" – ");

  const period = calculatePeriodDetails(contract.startDate, contract.endDate);

  const payload: Record<string, string> = {
    contractNo: `Mob. ${tenant?.phoneNumber ?? ""},     Email id: ${tenant?.email ?? ""}`,
    date: formatDate(new Date()),
    landlordName,
    tenantName: tenant?.fullName ?? tenant?.name ?? "",
    subjectOfTenancy,

    startDate: formatDate(contract.startDate),
    endDate: formatDate(contract.endDate),

    periodOfTenancy: period.text,

    rentAmount: formatRent(
      contract.rentAmount / (unitCount * (period.totalMonths || 1)),
      unitCount,
      period.totalMonths,
      contract.vatEnabled ?? 0,
      contract.adminFee ?? 0,
    ),

    paymentFrequency: contract.paymentFrequency ?? "Monthly",
    observations: contract.remarks || "",
  };

  const templateBytes = fs.readFileSync(TEMPLATE_PATH);
  const pdfDoc = await PDFDocument.load(templateBytes);

  const page = pdfDoc.getPages()[0];
  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  Object.entries(payload).forEach(([key, value]) => {
    if (!value || !FIELDS[key]) return;
    const [x, y, size] = FIELDS[key];
    if (key === "rentAmount") {
      page.drawText(String(value), {
        x: 70,
        y,
        size,
        font,
        color: rgb(0, 0, 0),
        maxWidth: 430,
        lineHeight: 12,
      });
      return;
    }

    if (key === "observations") {
      const lineHeight = 15;
      const words = String(value).replace(/\s+/g, " ").trim().split(" ");

      const lines: { text: string; x: number }[] = [];
      let currentLine = "";

      for (const word of words) {
        if (!word) continue;
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        const currentMaxWidth = lines.length === 0 ? 375 : 455;
        const testWidth = font.widthOfTextAtSize(testLine, size);

        if (testWidth > currentMaxWidth && currentLine) {
          lines.push({
            text: currentLine,
            x: lines.length === 0 ? 150 : 70,
          });
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) {
        lines.push({
          text: currentLine,
          x: lines.length === 0 ? 150 : 70,
        });
      }

      lines.slice(0, 4).forEach((line, i) => {
        page.drawText(line.text, {
          x: line.x,
          y: y - i * lineHeight,
          size,
          font,
          color: rgb(0, 0, 0),
        });
      });

      return;
    }

    page.drawText(String(value), {
      x,
      y,
      size,
      font,
      color: rgb(0, 0, 0),
    });
  });

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}
