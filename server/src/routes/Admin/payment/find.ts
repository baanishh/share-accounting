import { Model } from "./../../../database/models/index";
import express, { Request, Response } from "express";
import Repository from "../../../database/repository";
import mongoose from "mongoose";
import { generateContractPdf } from "../../../utlis/generateContractPdf";
import { format } from "date-fns";
import * as XLSX from "xlsx";

const router = express();

router.post("/single", async (req: Request, res: Response) => {
  try {
    const { contract_id } = req.body;
    const payment: any = await Repository.paymentRepo.getSinglePayment({
      contract: new mongoose.Types.ObjectId(contract_id),
    });
    if (!payment) {
      return res.status(400).json({
        success: false,
        message: "Payment not found",
      });
    }
    const formatDate = (date: any) =>
      date ? format(new Date(date), "yyyy-MM-dd") : null;
    if (payment.contract) {
      payment.contract.startDate = formatDate(payment.contract.startDate);
      payment.contract.endDate = formatDate(payment.contract.endDate);
      if (payment.contract.securityDepositDate) {
        payment.contract.securityDepositDate = formatDate(
          payment.contract.securityDepositDate,
        );
      }
      if (payment.contract.adminFeeDate) {
        payment.contract.adminFeeDate = formatDate(
          payment.contract.adminFeeDate,
        );
      }
    }

    if (payment.installments?.length) {
      payment.installments = payment.installments.map((inst: any) => ({
        ...inst,
        dueDate: formatDate(inst.dueDate),
        paidDate: formatDate(inst.paidDate),
      }));
    }

    payment.invoiceDate = formatDate(payment.invoiceDate || payment.createdAt);
    payment.createdAt = formatDate(payment.createdAt);
    payment.updatedAt = formatDate(payment.updatedAt);

    res.status(200).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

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

router.post("/invoice-pdf", async (req: Request, res: Response) => {
  try {
    const { payment_id } = req.body;

    const payment = await Repository.paymentRepo.getSinglePayment({
      _id: new mongoose.Types.ObjectId(payment_id),
    });

    if (!payment) {
      return res
        .status(400)
        .json({ success: false, message: "Payment not found" });
    }

    const contract = payment.contract as any;
    const tenant = contract.tenant;
    const totalMonths = calculateTotalMonths(contract.startDate, contract.endDate);

    const pdfBuffer = await generateContractPdf({
      invoiceNumber: `GF-${new Date().getFullYear()}-${payment._id.toString().slice(-3).toUpperCase()}`,
      invoiceDate: new Date(payment.invoiceDate || contract.startDate)
        .toLocaleDateString("en-GB")
        .replace(/\//g, "."),
      tenantName: tenant.fullName,
      totalAmount: contract.rentAmount,
      noOfUnits: contract.units?.length ?? 1,
      periodMonths: totalMonths,
      unitPrice: contract.unitPrice / (contract.units?.length || 1),
      securityDeposit: contract.securityDeposit ?? 0,
      securityDepositDate: contract.securityDepositDate
        ? new Date(contract.securityDepositDate).toLocaleDateString("en-GB")
        : undefined,
      securityDepositBalance: contract.securityDepositBalance ?? 0,
      adminFee: contract.adminFee ?? 0,
      adminFeeDate: contract.adminFeeDate
        ? new Date(contract.adminFeeDate).toLocaleDateString("en-GB")
        : undefined,
      adminFeeBalance: contract.adminFeeBalance ?? 0,
      vatEnabled: Boolean(contract.vatEnabled),
      vatAmount: contract.vatAmount,
      grandTotal: payment.grandTotal,
      installments: payment.installments.map((inst: any) => ({
        label: inst.periodLabel,
        date: new Date(inst.paidDate || inst.dueDate)
          .toLocaleDateString("en-GB")
          .replace(/\//g, "/"),
        amount: inst.amount,
        vat: inst.vatAmount,
        total: inst.totalAmount,
        balance: inst.balance,
      })),
    });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=invoice-${payment_id}.pdf`,
    );
    res.send(pdfBuffer);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

interface PaymentListItem {
  paymentId: mongoose.Types.ObjectId;
  contractId: mongoose.Types.ObjectId;
  contractLabel: string;
  tenantName: string;
  propertyName: string;
  month: string;
  periodLabel: string;
  amount: number;
  vatAmount?: number;
  totalAmount: number;
  dueDate: Date;
  paidDate?: Date;
  status: "0" | "1" | "2";
}

interface PaymentFacet {
  data: PaymentListItem[];
  total: { count: number }[];
  totalAmount: { total: number }[];
}

router.post("/list", async (req: Request, res: Response) => {
  try {
    const {
      search,
      sort_by,
      sort_order,
      page = 1,
      limit = 10,
      date,
    } = req.body;

    const skip = (Number(page) - 1) * Number(limit);

    let filterStart: Date;
    let filterEnd: Date;

    if (date && date.includes("-")) {
      const [year, month] = date.split("-").map(Number);
      filterStart = new Date(year, month - 1, 1);
      filterEnd = new Date(year, month, 0, 23, 59, 59, 999);
    } else if (date && date.length === 4) {
      const year = Number(date);
      filterStart = new Date(year, 0, 1);
      filterEnd = new Date(year, 12, 0, 23, 59, 59, 999);
    } else {
      const now = new Date();
      filterStart = new Date(now.getFullYear(), now.getMonth(), 1);
      filterEnd = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        0,
        23,
        59,
        59,
        999,
      );
    }

    let searchValue = search;
    if (search) {
      const statusMap: Record<string, string> = {
        paid: "1",
        pending: "0",
        overdue: "2",
      };
      const normalized = search.trim().toLowerCase();
      if (statusMap[normalized] !== undefined) {
        searchValue = statusMap[normalized];
      }
    }

    const pipeline: mongoose.PipelineStage[] = [];

    pipeline.push({
      $lookup: {
        from: "contracts",
        localField: "contract",
        foreignField: "_id",
        as: "contract",
      },
    });
    pipeline.push({
      $unwind: { path: "$contract", preserveNullAndEmptyArrays: true },
    });

    pipeline.push({
      $lookup: {
        from: "tenants",
        localField: "contract.tenant",
        foreignField: "_id",
        as: "tenant",
      },
    });
    pipeline.push({
      $unwind: { path: "$tenant", preserveNullAndEmptyArrays: true },
    });

    pipeline.push({
      $lookup: {
        from: "properties",
        localField: "contract.property",
        foreignField: "_id",
        as: "property",
      },
    });
    pipeline.push({
      $unwind: { path: "$property", preserveNullAndEmptyArrays: true },
    });

    pipeline.push({ $addFields: { originalInstallments: "$installments" } });

    pipeline.push({
      $unwind: { path: "$installments", includeArrayIndex: "installmentIndex" },
    });

    pipeline.push({
      $addFields: {
        nextInstallment: {
          $arrayElemAt: [
            "$originalInstallments",
            { $add: ["$installmentIndex", 1] },
          ],
        },
      },
    });

    pipeline.push({
      $match: {
        "installments.dueDate": { $gte: filterStart, $lte: filterEnd },
      },
    });

    pipeline.push({
      $addFields: {
        contractLabel: "$contract.contractName",
        month: {
          $dateToString: { format: "%B %Y", date: "$installments.dueDate" },
        },
        tenantName: {
          $trim: {
            input: {
              $arrayElemAt: [{ $split: ["$tenant.fullName", " "] }, 0],
            },
          },
        },
        amount: "$installments.amount",
        vatAmount: "$installments.vatAmount",
        totalAmount: "$installments.totalAmount",
        dueDate: {
          $dateToString: { format: "%Y-%m-%d", date: "$installments.dueDate" },
        },
        paidDate: {
          $cond: {
            if: { $ne: ["$installments.paidDate", null] },
            then: {
              $dateToString: {
                format: "%Y-%m-%d",
                date: "$installments.paidDate",
              },
            },
            else: null,
          },
        },
        status: "$installments.status",
        periodLabel: "$installments.periodLabel",
        dueDateStr: {
          $dateToString: { format: "%Y-%m-%d", date: "$installments.dueDate" },
        },
        paidDateStr: {
          $cond: {
            if: { $ne: ["$installments.paidDate", null] },
            then: {
              $dateToString: {
                format: "%Y-%m-%d",
                date: "$installments.paidDate",
              },
            },
            else: "",
          },
        },
        amountStr: { $toString: "$installments.amount" },
        totalAmountStr: { $toString: "$installments.totalAmount" },
        statusStr: { $toString: "$installments.status" },
      },
    });

    if (searchValue) {
      const isStatusSearch = ["0", "1", "2"].includes(searchValue);

      pipeline.push({
        $match: {
          $or: isStatusSearch
            ? [{ statusStr: searchValue }]
            : [
                { contractLabel: { $regex: searchValue, $options: "i" } },
                { "tenant.fullName": { $regex: searchValue, $options: "i" } },
                {
                  "property.propertyName": {
                    $regex: searchValue,
                    $options: "i",
                  },
                },
                { month: { $regex: searchValue, $options: "i" } },
                { periodLabel: { $regex: searchValue, $options: "i" } },
                { dueDateStr: { $regex: searchValue, $options: "i" } },
                { paidDateStr: { $regex: searchValue, $options: "i" } },
                { amountStr: { $regex: searchValue, $options: "i" } },
                { totalAmountStr: { $regex: searchValue, $options: "i" } },
              ],
        },
      });
    }

    pipeline.push({
      $sort: {
        [sort_by && sort_by !== "default" ? sort_by : "dueDate"]:
          sort_order === "ASC" ? 1 : -1,
      },
    });

    pipeline.push({
      $project: {
        _id: 0,
        paymentId: "$_id",
        contractId: "$contract._id",
        contractLabel: 1,
        tenantName: 1,
        propertyName: "$property.propertyName",
        month: 1,
        periodLabel: 1,
        amount: 1,
        vatAmount: 1,
        totalAmount: 1,
        dueDate: 1,
        paidDate: 1,
        status: 1,
      },
    });

    pipeline.push({
      $facet: {
        data: [{ $skip: skip }, { $limit: Number(limit) }],
        total: [{ $count: "count" }],
        totalAmount: [
          {
            $group: {
              _id: null,
              total: { $sum: "$totalAmount" },
            },
          },
        ],
      },
    });

    const [result] = await Model.Payment.aggregate<PaymentFacet>(pipeline);

    const total = result?.total?.[0]?.count ?? 0;
    const totalAmount = result?.totalAmount?.[0]?.total ?? 0;

    return res.status(200).json({
      success: true,
      data: result?.data ?? [],
      meta: {
        total,
        totalAmount,
        page: Number(page),
        limit: Number(limit),
        total_pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

router.post("/download", async (req: Request, res: Response) => {
  try {
    const {
      search,
      sort_by,
      sort_order = "DESC",
      from_date,
      to_date,
      date,
    } = req.body;

    const now = new Date();
    now.setUTCHours(23, 59, 59, 999);

    const sortField =
      sort_by && typeof sort_by === "string" && sort_by.trim() !== ""
        ? sort_by.trim()
        : "installments.dueDate";

    let filterStart: Date | null = null;
    let filterEnd: Date | null = null;

    if (date && date.includes("-")) {
      const [year, month] = date.split("-").map(Number);
      filterStart = new Date(year, month - 1, 1);
      filterEnd = new Date(year, month, 0, 23, 59, 59, 999);
    } else if (date && date.length === 4) {
      const year = Number(date);
      filterStart = new Date(year, 0, 1);
      filterEnd = new Date(year, 12, 0, 23, 59, 59, 999);
    } else if (from_date || to_date) {
      if (from_date) filterStart = new Date(from_date);
      if (to_date) {
        filterEnd = new Date(to_date);
        filterEnd.setHours(23, 59, 59, 999);
      }
    }

    const pipeline: mongoose.PipelineStage[] = [];

    pipeline.push({
      $lookup: {
        from: "contracts",
        localField: "contract",
        foreignField: "_id",
        as: "contract",
      },
    });
    pipeline.push({
      $unwind: { path: "$contract", preserveNullAndEmptyArrays: true },
    });

    pipeline.push({
      $lookup: {
        from: "tenants",
        localField: "contract.tenant",
        foreignField: "_id",
        as: "tenant",
      },
    });
    pipeline.push({
      $unwind: { path: "$tenant", preserveNullAndEmptyArrays: true },
    });

    pipeline.push({
      $lookup: {
        from: "properties",
        localField: "contract.property",
        foreignField: "_id",
        as: "property",
      },
    });
    pipeline.push({
      $unwind: { path: "$property", preserveNullAndEmptyArrays: true },
    });

    pipeline.push({
      $addFields: { originalInstallments: "$installments" },
    });

    pipeline.push({
      $unwind: { path: "$installments", includeArrayIndex: "installmentIndex" },
    });

    pipeline.push({
      $addFields: {
        nextInstallment: {
          $arrayElemAt: [
            "$originalInstallments",
            { $add: ["$installmentIndex", 1] },
          ],
        },
      },
    });

    pipeline.push({
      $match: {
        "installments.dueDate": { $gte: filterStart, $lte: filterEnd },
      },
    });

    if (filterStart || filterEnd) {
      const dateFilter: any = {};
      if (filterStart) dateFilter.$gte = filterStart;
      if (filterEnd) dateFilter.$lte = filterEnd;
      pipeline.push({
        $match: { "installments.dueDate": dateFilter },
      });
    }

    pipeline.push({
      $addFields: {
        contractLabel: "$contract.contractName",
        month: {
          $dateToString: { format: "%B %Y", date: "$installments.dueDate" },
        },
      },
    });

    if (search) {
      pipeline.push({
        $match: {
          $or: [
            { contractLabel: { $regex: search, $options: "i" } },
            { "tenant.fullName": { $regex: search, $options: "i" } },
            { "property.propertyName": { $regex: search, $options: "i" } },
            { month: { $regex: search, $options: "i" } },
            { "installments.periodLabel": { $regex: search, $options: "i" } },
          ],
        },
      });
    }

    pipeline.push({
      $sort: { [sortField]: sort_order === "ASC" ? 1 : -1 },
    });

    pipeline.push({
      $project: {
        _id: 0,
        contractLabel: "$contract.contractName",
        tenantName: {
          $trim: {
            input: {
              $arrayElemAt: [{ $split: ["$tenant.fullName", " "] }, 0],
            },
          },
        },
        propertyName: "$property.propertyName",
        month: 1,
        startDate: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$contract.startDate",
          },
        },
        endDate: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$contract.endDate",
          },
        },
        amount: "$installments.amount",
        vatAmount: "$installments.vatAmount",
        totalAmount: "$installments.totalAmount",
        dueDate: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$installments.dueDate",
          },
        },
        paidDate: {
          $cond: {
            if: { $ne: ["$installments.paidDate", null] },
            then: {
              $dateToString: {
                format: "%Y-%m-%d",
                date: "$installments.paidDate",
              },
            },
            else: null,
          },
        },
        status: "$installments.status",
      },
    });

    const payments: any[] = await Model.Payment.aggregate(pipeline);

    const formattedData: any[] = payments.map((p) => ({
      "Contract Name": p.contractLabel ?? "",
      "Tenant Name": p.tenantName ?? "",
      "Property Name": p.propertyName ?? "",
      Month: p.month ?? "",
      Period: p.startDate && p.endDate ? `${p.startDate} - ${p.endDate}` : "",
      Amount: p.amount ?? 0,
      "VAT Amount": p.vatAmount ?? 0,
      "Total Amount": p.totalAmount ?? 0,
      "Due Date": p.dueDate ?? "",
      "Paid Date": p.paidDate ?? "",
      Status:
        Number(p.status) === 1
          ? "Paid"
          : Number(p.status) === 2
            ? "Overdue"
            : "Pending",
    }));

    const totalAmount = payments.reduce((s, p) => s + (p.totalAmount || 0), 0);
    const totalVAT = payments.reduce((s, p) => s + (p.vatAmount || 0), 0);
    const totalNet = payments.reduce((s, p) => s + (p.amount || 0), 0);

    formattedData.push({
      "Contract Name": "Total",
      "Tenant Name": "",
      "Property Name": "",
      Month: "",
      Period: "",
      Amount: totalNet,
      "VAT Amount": totalVAT,
      "Total Amount": totalAmount,
      "Due Date": "",
      "Paid Date": "",
      Status: "",
    });

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Payments");

    const buffer = XLSX.write(workbook, {
      type: "buffer",
      bookType: "xlsx",
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader("Content-Disposition", "attachment; filename=payments.xlsx");

    res.send(buffer);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Excel download failed",
      error: (error as Error).message,
    });
  }
});

export default router;
