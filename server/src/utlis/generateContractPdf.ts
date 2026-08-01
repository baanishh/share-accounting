import puppeteer from "puppeteer";
import chromium from "@sparticuz/chromium";
import path from "path";
import fs from "fs";

function numberToWords(amount: number): string {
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

  function convert(n: number): string {
    if (n === 0) return "";
    if (n < 20) return ones[n] + " ";
    if (n < 100) return tens[Math.floor(n / 10)] + " " + ones[n % 10] + " ";
    if (n < 1000)
      return ones[Math.floor(n / 100)] + " Hundred " + convert(n % 100);
    if (n < 100000)
      return convert(Math.floor(n / 1000)) + "Thousand " + convert(n % 1000);
    return convert(Math.floor(n / 100000)) + "Lakh " + convert(n % 100000);
  }

  const intPart = Math.floor(amount);
  const decPart = Math.round((amount - intPart) * 100);
  let result = convert(intPart).trim() + " Dirham";
  if (decPart > 0) result += " and " + convert(decPart).trim() + " Fils";
  else result += " and No Fils";
  return result;
}

export async function generateContractPdf(data: {
  invoiceNumber: string;
  invoiceDate: string;
  tenantName: string;
  totalAmount: number;
  noOfUnits: number;
  periodMonths: number;
  unitPrice?: number;
  securityDeposit: number;
  securityDepositDate?: string;
  securityDepositBalance?: number;
  adminFee: number;
  adminFeeDate?: string;
  adminFeeBalance?: number;
  vatEnabled: boolean;
  vatAmount?: number;
  grandTotal: number;
  installments: {
    label: string;
    date: string;
    amount: number;
    vat?: number;
    total: number;
    balance?: number;
  }[];
}): Promise<Buffer> {
  const fmt = (n: number) =>
    n.toLocaleString("en-AE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const rentTotal = data.totalAmount;
  const unitPrice = data.unitPrice ?? (data.totalAmount / (data.noOfUnits * data.periodMonths));
  const sdPct =
    rentTotal > 0
      ? parseFloat(((data.securityDeposit / rentTotal) * 100).toFixed(2))
      : 0;
  const vatPct =
    data.vatEnabled && data.vatAmount && (rentTotal + data.adminFee) > 0
      ? parseFloat(((data.vatAmount / (rentTotal + data.adminFee)) * 100).toFixed(2))
      : 5;

  const invoiceTotal =
    rentTotal +
    data.securityDeposit +
    data.adminFee +
    (data.vatEnabled && data.vatAmount ? data.vatAmount : 0);

  const paymentGrandTotal =
    data.securityDeposit +
    data.adminFee +
    data.installments.reduce((sum, inst) => sum + inst.total, 0);

  const balanceGrandTotal =
    (data.securityDepositBalance ?? 0) +
    (data.adminFeeBalance ?? 0) +
    data.installments.reduce((sum, inst) => sum + (inst.balance ?? 0), 0);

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

  const installmentRows = data.installments
    .map((inst, i) => {
      const sl = i + 3;
      const label =
        (ordinals[i] ?? `${i + 1}th`) +
        " PAYMENT" +
        (data.vatEnabled && inst.vat ? " + VAT" : "");
      return `
        <tr>
          <td class="center">${sl}</td>
          <td>${label}</td>
          <td class="center">${inst.date}</td>
          <td class="right">${fmt(inst.amount)}</td>
          <td class="right">${inst.balance !== undefined ? fmt(inst.balance) : "0.00"}</td>
          <td class="right">${inst.vat ? fmt(inst.vat) : "-"}</td>
          <td class="right">${fmt(inst.total)}</td>
        </tr>`;
    })
    .join("");

  const thinFont = path.join(process.cwd(), "public/fonts/Degular-Thin.otf");
  const regularFont = path.join(
    process.cwd(),
    "public/fonts/Degular-Regular.otf",
  );
  const semiboldFont = path.join(
    process.cwd(),
    "public/fonts/Degular-Semibold.otf",
  );
  const boldFont = path.join(process.cwd(), "public/fonts/Degular-Bold.otf");

  const logoPath = path.join(process.cwd(), "public/images/logo.png");
  const logoSrc = fs.existsSync(logoPath)
    ? `data:image/png;base64,${fs.readFileSync(logoPath).toString("base64")}`
    : "";

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

   @font-face {
      font-family: 'Degular';
      src: url('file://${thinFont}') format('opentype');
      font-weight: 100;
    }

    @font-face {
      font-family: 'Degular';
      src: url('file://${regularFont}') format('opentype');
      font-weight: 400;
    }

    @font-face {
      font-family: 'Degular';
      src: url('file://${semiboldFont}') format('opentype');
      font-weight: 600;
    }

    @font-face {
      font-family: 'Degular';
      src: url('file://${boldFont}') format('opentype');
      font-weight: 700;
    }

    html, body {
      height: auto;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Degular', sans-serif;
      font-size: 11px;
      color: #000;
      padding: 20px 28px;
      background: #fff;
      letter-spacing: 0.3px;
    }

    /* ── HEADER ── */
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
    }
    .company-name {
      font-size: 24px;
      font-weight: bold;
      color: #1a3a8c;
      line-height: 32px;
      letter-spacing: 0.05em;
    }
    .company-sub {
      font-size: 14px;
      color: #1a3a8c;
      margin-top: 2px;
    }
    .arabic-company {
      text-align: right;
      direction: rtl;
      min-width: 0;
      letter-spacing: 0.05em;
      line-height: 20px;
    }
    
    .arabic-title {
      font-size: 20px;
      font-weight: bold;
      color: #1e40af;
      line-height: 1.2;
    }
    
    .arabic-subtitle {
      font-size: 14px;
      color: #1d4ed8;
      margin-top: 2px;
      line-height: 1.2;
    }
    .invoice-right { text-align: right; }
    .invoice-title {
      font-size: 26px;
      font-weight: bold;
      color: #1a3a8c;
      line-height: 1.1;
    }
    .invoice-meta {
      font-size: 10px;
      margin-top: 3px;
      line-height: 1.6;
      width: 100%;
      display: flex;
      justify-content: flex-end; /* keep block at right side */
      gap: 16px; /* space between INV and DATE */
    }
    .invoice-meta div {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap:4px
    }
    .invoice-box {
      border: 1px solid #000;
      padding: 2px 6px;
      display: inline-block;
      text-align: center;
      white-space: nowrap;
    }
    
    .invoice-meta p {
      margin: 0;
      white-space: nowrap;
    }

    /* ── DIVIDERS ── */
    .divider-thick {
      border: none;
      border-top: 2.5px solid #1a3a8c;
      margin: 8px 0 6px 0;
    }
    .divider-thin {
      border: none;
      border-top: 1px solid #1a3a8c;
      margin: 6px 0;
    }

    /* ── TENANT ── */
    .tenant-section {
      font-size: 14px;
      font-weight: bold;
      margin: 6px 0;
      line-height: 20px;
      letter-spacing: 0.05em;
      margin-bottom:14px;
      color: #1a3a8c;
    }
    
    .payment-title {
      color: #1a3a8c;
      line-height: 20px;
      letter-spacing: 0.05em;
    }

    /* ── TABLES ── */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0;
      font-size: 10.5px;
    }
    th {
      color: #000;
      padding: 7px 7px;
      font-size: 10px;
      font-weight: bold;
      text-align: center;
      border: 0.5px solid #000;
    }
    td {
      padding: 9px 9px;
      border: 0.5px solid #000;
      vertical-align: middle;
      text-align: center;
    }

    /* Total row */
    .total-row td {
      background-color: #dce5f5 !important;
      vertical-align: middle;
      color: #1a3a8c;
    }

    /* Grand total */
    .grand-total-row td {
      background-color: #dce5f5 !important;
      vertical-align: middle;
      color: #1a3a8c;
      font-weight: bold;
    }

    /* ── ALIGNMENT HELPERS ── */
    .center { text-align: center; }
    .right  { text-align: right; }
    .left   { text-align: left; }

    /* ── SECTION TITLE ── */
    .section-title {
      font-size: 12px;
      font-weight: bold;
      color: #1a3a8c;
      margin: 24px;
    }

    /* ── COLUMN WIDTHS - Invoice Table ── */
    .inv-sl     { width: 5%; }
    .inv-desc   { width: 36%; }
    .inv-units  { width: 10%; }
    .inv-price  { width: 16%; }
    .inv-period { width: 12%; }
    .inv-amt    { width: 13%; }

    /* ── COLUMN WIDTHS - Payment Table ── */
    .pay-sl    { width: 5%; }
    .pay-det   { width: 25%; }
    .pay-date  { width: 12%; }
    .pay-rent  { width: 14%; }
    .pay-bal   { width: 16%; }
    .pay-vat   { width: 12%; }
    .pay-total { width: 16%; }
  </style>
</head>
<body>
<div style="border: 1.5px solid #1a3a8c; padding: 40px;">

  <!-- ── HEADER ── -->
  <div class="header">
    <div>
      <div class="company-name">Grand falcon</div>
      <div class="company-sub">Real Estate Management L.L.C.</div>
    </div>
     <div style="display:flex; flex-direction:column; align-items:center; flex-shrink:0;">
    <img src="${logoSrc}" alt="Logo" style="height:82px; width:100px; object-fit:contain;" />
     <p style="font-size:11px; font-weight:900; letter-spacing:0.15em; color:#1e3a8a; margin-top:4px;">INVOICE</p>
    </div>
    <div class="invoice-right">
      <div class="arabic-company">
       <p class="arabic-title">جراند فالكون</p>
       <p class="arabic-subtitle">لإدارة العـقـارات ذ.م.م</p>
     </div>
    </div>
  </div>
  <div class="invoice-meta">
   <div>
    <p><b>INV#: &nbsp;</b> <span class="invoice-box">${data.invoiceNumber}</span></p>
    <p><b>DATE: &nbsp;</b> ${data.invoiceDate}</p>
   </div>
 </div>

  

  <!-- ── TENANT ── -->
  <div class="tenant-section">
    M/S. &nbsp;&nbsp; ${data.tenantName.toUpperCase()}
  </div>

  <!-- ── INVOICE TABLE ── -->
  <table>
    <thead>
      <tr>
        <th class="inv-sl">SL #</th>
        <th class="inv-desc">Description</th>
        <th class="inv-units">No.of Units</th>
        <th class="inv-price">Unit Price (AED)</th>
        <th class="inv-period">Period (Months)</th>
        <th class="inv-amt">Amount (AED)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="center">1</td>
        <td>
          Rent for ${data.noOfUnits} Service units @${fmt(unitPrice)}<br/>
          <span style="font-size:9px;">
            Date: ${data.installments[0]?.date ?? ""} - ${data.installments[data.installments.length - 1]?.date ?? ""}
            &nbsp; IN MW4
          </span>
        </td>
        <td class="center">${data.noOfUnits}</td>
        <td class="right">${fmt(unitPrice)}</td>
        <td class="center">${data.periodMonths}</td>
        <td class="right">${fmt(rentTotal)}</td>
      </tr>
      <tr>
        <td></td>
        <td><b>SECURITY DEPOSIT@${sdPct}%</b></td>
        <td></td><td></td><td></td>
        <td class="right">${fmt(data.securityDeposit)}</td>
      </tr>
      ${
        data.vatEnabled && data.vatAmount
          ? `
      <tr>
        <td></td>
        <td><b>VAT</b></td>
        <td></td><td></td><td></td>
        <td class="right">${fmt(data.vatAmount)}</td>
      </tr>`
          : ""
      }
      <tr>
        <td></td>
        <td><b>ADMIN FEE</b></td>
        <td></td><td></td><td></td>
        <td class="right">${fmt(data.adminFee)}</td>
      </tr>
      <!-- ── TOTAL ROW ── -->
      <tr class="total-row">
        <td style="font-weight:bold; white-space:nowrap;">TOTAL AED</td>
        <td colspan="4" style="font-weight:bold;">
          ${numberToWords(invoiceTotal)}
        </td>
        <td class="right" style="font-weight:bold;">${fmt(invoiceTotal)}</td>
      </tr>
    </tbody>
  </table>

  <!-- ── PAYMENT DETAILS ── -->
  <div class="section-title"></div>

  <table>
    <thead>
      <tr>
       <th colspan="7" class="payment-title">PAYMENT DETAILS</th>
      </tr>
      <tr>
        <th class="pay-sl">SL#</th>
        <th class="pay-det">DETAILS</th>
        <th class="pay-date">DATE</th>
        <th class="pay-rent">RENT/SD</th>
        <th class="pay-bal">BALANCE</th>
        <th class="pay-vat">VAT</th>
        <th class="pay-total">TOTAL</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="center">1</td>
        <td>SECURITY DEPOSIT</td>
        <td class="center">${data.securityDepositDate ?? data.installments[0]?.date ?? "-"}</td>
        <td class="right">${fmt(data.securityDeposit)}</td>
        <td class="right">${data.securityDepositBalance != null ? fmt(data.securityDepositBalance) : "-"}</td>
        <td class="right">-</td>
        <td class="right">${fmt(data.securityDeposit)}</td>
      </tr>
      <tr>
        <td class="center">2</td>
        <td>ADMIN FEE</td>
        <td class="center">${data.adminFeeDate ?? data.installments[0]?.date ?? "-"}</td>
        <td class="right">${fmt(data.adminFee)}</td>
        <td class="right">${data.adminFeeBalance != null ? fmt(data.adminFeeBalance) : "-"}</td>
        <td class="right">-</td>
        <td class="right">${fmt(data.adminFee)}</td>
      </tr>
      ${installmentRows}
      <tr class="grand-total-row">
        <td colspan="4">GRAND TOTAL</td>
        <td class="right">${fmt(balanceGrandTotal)}</td>
        <td></td>
        <td class="right">${fmt(paymentGrandTotal)}</td>
      </tr>
    </tbody>
  </table>
</div>
</body>
</html>`;

  const isProduction =
    process.env.NODE_ENV === "production" || process.env.RENDER === "true";

  const browser = await puppeteer.launch({
    args: isProduction ? chromium.args : ["--no-sandbox"],
    defaultViewport: null,
    executablePath: isProduction ? await chromium.executablePath() : undefined,
    headless: true,
  });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle0" });
  const pdfBuffer = await page.pdf({
    format: "A4",
    printBackground: true,
    margin: { top: "8mm", bottom: "8mm", left: "8mm", right: "8mm" },
    preferCSSPageSize: false,
  });
  await browser.close();

  return Buffer.from(pdfBuffer);
}
