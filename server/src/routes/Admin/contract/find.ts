import express, { Request, Response } from "express";
import Repository from "../../../database/repository";
import mongoose from "mongoose";
import { IContract } from "../../../database/models/contract";
import { generateContractPdf } from "./pdf";
import * as XLSX from "xlsx";

const router = express();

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
    const pipeline: mongoose.PipelineStage[] = [];

    pipeline.push({
      $match: { isDeleted: 0 },
    });

    if (date) {
      if (date.includes("-")) {
        const [year, month] = date.split("-").map(Number);
        const filterStart = new Date(year, month - 1, 1);
        const filterEnd = new Date(year, month, 0, 23, 59, 59, 999);
        pipeline.push({
          $match: {
            startDate: { $lte: filterEnd },
            endDate: { $gte: filterStart },
          },
        });
      } else if (date.length === 4) {
        const year = Number(date);
        const filterStart = new Date(year, 0, 1);
        const filterEnd = new Date(year, 12, 0, 23, 59, 59, 999);
        pipeline.push({
          $match: {
            startDate: { $lte: filterEnd },
            endDate: { $gte: filterStart },
          },
        });
      }
    }

    pipeline.push({
      $lookup: {
        from: "tenants",
        localField: "tenant",
        foreignField: "_id",
        as: "tenant",
      },
    });

    pipeline.push({
      $unwind: {
        path: "$tenant",
        preserveNullAndEmptyArrays: true,
      },
    });

    pipeline.push({
      $lookup: {
        from: "properties",
        localField: "property",
        foreignField: "_id",
        as: "property",
      },
    });

    pipeline.push({
      $unwind: {
        path: "$property",
        preserveNullAndEmptyArrays: true,
      },
    });

    pipeline.push({
      $addFields: {
        totalUnits: { $size: { $ifNull: ["$units", []] } },
        startDateStr: {
          $dateToString: { format: "%Y-%m-%d", date: "$startDate" },
        },
        endDateStr: { $dateToString: { format: "%Y-%m-%d", date: "$endDate" } },
        rentAmountStr: { $toString: "$rentAmount" },
        totalUnitsStr: {
          $toString: { $size: { $ifNull: ["$units", []] } },
        },
      },
    });

    if (search) {
      pipeline.push({
        $match: {
          $or: [
            { "tenant.fullName": { $regex: search, $options: "i" } },
            { "tenant.email": { $regex: search, $options: "i" } },
            { "property.propertyName": { $regex: search, $options: "i" } },
            { contractName: { $regex: search, $options: "i" } },
            { status: { $regex: search, $options: "i" } },
            { startDateStr: { $regex: search, $options: "i" } },
            { endDateStr: { $regex: search, $options: "i" } },
            { rentAmountStr: { $regex: search, $options: "i" } },
            { totalUnitsStr: { $regex: search, $options: "i" } },
          ],
        },
      });
    }

    pipeline.push({
      $addFields: {
        startDate: "$startDateStr",
        endDate: "$endDateStr",
      },
    });

    pipeline.push({
      $sort: {
        [sort_by && sort_by !== "default" ? sort_by : "createdAt"]:
          sort_order === "ASC" ? 1 : -1,
      },
    });

    pipeline.push({
      $facet: {
        data: [{ $skip: skip }, { $limit: limit }],
        total: [{ $count: "count" }],
      },
    });

    interface ContractFacet {
      data: IContract[];
      total: { count: number }[];
    }

    const [result] =
      await Repository.contractRepo.listContracts<ContractFacet>(pipeline);

    const total = result?.total?.[0]?.count ?? 0;

    res.status(200).json({
      success: true,
      data: result?.data ?? [],
      meta: {
        total,
        page,
        limit,
        total_pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

router.post("/generate/pdf", async (req: Request, res: Response) => {
  try {
    const { contract_id } = req.body;
    const landlordName =
      "M/S. GRAND FALCON REAL ESTATE MANAGEMENT- L.L.C - O.P.C";

    const pdfBuffer = await generateContractPdf(contract_id, landlordName);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="contract_${contract_id}.pdf"`,
    );
    res.setHeader("Content-Length", pdfBuffer.length);
    return res.send(pdfBuffer);
  } catch (error) {
    const message = (error as Error).message;

    if (message.includes("not found")) {
      return res.status(404).json({ success: false, message });
    }

    console.error("[ContractPDF Route]", error);
    return res.status(500).json({
      success: false,
      message: "Failed to generate contract PDF",
      error: message,
    });
  }
});

router.post("/download", async (req: Request, res: Response) => {
  try {
    const {
      search,
      sort_by = "createdAt",
      sort_order = "DESC",
      from_date,
      to_date,
      date,
    } = req.body;

    const pipeline: mongoose.PipelineStage[] = [];

    pipeline.push({
      $match: { isDeleted: 0 },
    });

    if (date) {
      if (date.includes("-")) {
        const [year, month] = date.split("-").map(Number);
        const filterStart = new Date(year, month - 1, 1);
        const filterEnd = new Date(year, month, 0, 23, 59, 59, 999);
        pipeline.push({
          $match: {
            startDate: { $lte: filterEnd },
            endDate: { $gte: filterStart },
          },
        });
      } else if (date.length === 4) {
        const year = Number(date);
        const filterStart = new Date(year, 0, 1);
        const filterEnd = new Date(year, 12, 0, 23, 59, 59, 999);
        pipeline.push({
          $match: {
            startDate: { $lte: filterEnd },
            endDate: { $gte: filterStart },
          },
        });
      }
    } else if (from_date || to_date) {
      const dateFilter: any = {};

      if (from_date) {
        const fromDate = new Date(from_date);
        if (isNaN(fromDate.getTime())) {
          throw new Error("Invalid from_date");
        }
        dateFilter.$gte = fromDate;
      }

      if (to_date) {
        const toDate = new Date(to_date);
        if (isNaN(toDate.getTime())) {
          throw new Error("Invalid to_date");
        }
        toDate.setHours(23, 59, 59, 999);
        dateFilter.$lte = toDate;
      }

      pipeline.push({
        $match: {
          startDate: dateFilter,
        },
      });
    }

    pipeline.push({
      $lookup: {
        from: "tenants",
        localField: "tenant",
        foreignField: "_id",
        as: "tenant",
      },
    });

    pipeline.push({
      $unwind: {
        path: "$tenant",
        preserveNullAndEmptyArrays: true,
      },
    });

    pipeline.push({
      $lookup: {
        from: "properties",
        localField: "property",
        foreignField: "_id",
        as: "property",
      },
    });

    pipeline.push({
      $unwind: {
        path: "$property",
        preserveNullAndEmptyArrays: true,
      },
    });

    pipeline.push({
      $addFields: {
        totalUnits: { $size: { $ifNull: ["$units", []] } },
        startDateStr: {
          $dateToString: { format: "%Y-%m-%d", date: "$startDate" },
        },
        endDateStr: { $dateToString: { format: "%Y-%m-%d", date: "$endDate" } },
        rentAmountStr: { $toString: "$rentAmount" },
        totalUnitsStr: {
          $toString: { $size: { $ifNull: ["$units", []] } },
        },
      },
    });

    if (search) {
      pipeline.push({
        $match: {
          $or: [
            { "tenant.fullName": { $regex: search, $options: "i" } },
            { "tenant.email": { $regex: search, $options: "i" } },
            { "property.propertyName": { $regex: search, $options: "i" } },
            { contractName: { $regex: search, $options: "i" } },
            { startDateStr: { $regex: search, $options: "i" } },
            { endDateStr: { $regex: search, $options: "i" } },
            { rentAmountStr: { $regex: search, $options: "i" } },
            { totalUnitsStr: { $regex: search, $options: "i" } },
          ],
        },
      });
    }

    pipeline.push({
      $project: {
        propertyName: "$property.propertyName",
        tenantName: "$tenant.fullName",
        startDate: "$startDateStr",
        endDate: "$endDateStr",
        rentAmount: 1,
        totalUnits: 1,
      },
    });

    pipeline.push({
      $sort: {
        [sort_by]: sort_order === "ASC" ? 1 : -1,
      },
    });

    const contracts: any[] =
      await Repository.contractRepo.listContracts(pipeline);

    const formatDate = (date: Date) => {
      if (!date) return "";
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    const formattedData = contracts.map((c) => ({
      "Property Name": c.propertyName,
      Tenant: c.tenantName,
      "Start Date": formatDate(c.startDate),
      "End Date": formatDate(c.endDate),
      "Rent Amount": c.rentAmount,
      "Total Units": c.totalUnits,
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);

    const totalRent = contracts.reduce(
      (sum, c) => sum + (c.rentAmount || 0),
      0,
    );

    XLSX.utils.sheet_add_json(
      worksheet,
      [
        {
          "Property Name": "Total",
          Tenant: "",
          "Start Date": "",
          "End Date": "",
          "Rent Amount": totalRent,
          "Total Units": "",
        },
      ],
      { skipHeader: true, origin: -1 },
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Contracts");

    const buffer = XLSX.write(workbook, {
      type: "buffer",
      bookType: "xlsx",
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );

    res.setHeader("Content-Disposition", "attachment; filename=contracts.xlsx");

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
