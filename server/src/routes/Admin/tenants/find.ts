import express, { Request, Response } from "express";
import Repository from "../../../database/repository";
import mongoose from "mongoose";
import { ITenant } from "../../../database/models/tenant";
import ExcelJS from "exceljs";
import * as XLSX from "xlsx";

const router = express();

router.post("/single", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    const tenant = await Repository.TenantRepo.getSingleTenant({
      _id: new mongoose.Types.ObjectId(id),
    });

    if (tenant) {
      res.status(200).json({ success: true, data: tenant });
    } else {
      res.status(400).json({ success: false, message: "Tenant not found" });
    }
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

router.post("/list", async (req: Request, res: Response) => {
  try {
    const { search, sort_by, sort_order, page, limit } = req.body;
    const skip = (page - 1) * limit;

    const pipeline: mongoose.PipelineStage[] = [];

    pipeline.push({
      $match: {
        isDeleted: { $ne: 1 },
      },
    });

    pipeline.push({
      $lookup: {
        from: "contracts",
        let: { tenantId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$tenant", "$$tenantId"] },
                  { $ne: ["$isDeleted", 1] },
                ],
              },
            },
          },
        ],
        as: "contracts",
      },
    });

    pipeline.push({
      $addFields: {
        totalContracts: { $size: "$contracts" },
        contractNames: {
          $filter: {
            input: "$contracts.contractName",
            as: "name",
            cond: { $ne: ["$$name", null] },
          },
        },
      },
    });

    if (search) {
      const numericSearch = Number(search);
      pipeline.push({
        $match: {
          $or: [
            { fullName: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { phoneNumber: { $regex: search, $options: "i" } },
            { address: { $regex: search, $options: "i" } },
            {
              contractNames: { $elemMatch: { $regex: search, $options: "i" } },
            },
            // Only match totalContracts if search is a valid number
            ...(!isNaN(numericSearch) && search.trim() !== ""
              ? [{ totalContracts: numericSearch }]
              : []),
          ],
        },
      });
    }

    pipeline.push({
      $project: {
        contracts: 0,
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

    interface TenantFacet {
      data: (ITenant & { totalContracts: number; contractNames: string[] })[];
      total: { count: number }[];
    }

    const [result] =
      await Repository.TenantRepo.listTenants<TenantFacet>(pipeline);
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

router.post("/download", async (req: Request, res: Response) => {
  try {
    const {
      search,
      sort_by = "createdAt",
      sort_order = "DESC",
      from_date,
      to_date,
    } = req.body;

    const pipeline: mongoose.PipelineStage[] = [];

    pipeline.push({
      $match: {
        isDeleted: { $ne: 1 },
      },
    });

    if (from_date || to_date) {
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
          createdAt: dateFilter,
        },
      });
    }

    if (search) {
      pipeline.push({
        $match: {
          $or: [
            { fullName: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { phoneNumber: { $regex: search, $options: "i" } },
            { address: { $regex: search, $options: "i" } },
          ],
        },
      });
    }

    pipeline.push({
      $lookup: {
        from: "contracts",
        let: { tenantId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$tenant", "$$tenantId"] },
                  { $ne: ["$isDeleted", 1] },
                ],
              },
            },
          },
          {
            $project: {
              _id: 0,
              contractName: 1,
            },
          },
        ],
        as: "contracts",
      },
    });

    pipeline.push({
      $addFields: {
        totalContracts: { $size: "$contracts" },
        contractNames: {
          $filter: {
            input: "$contracts.contractName",
            as: "name",
            cond: { $ne: ["$$name", null] },
          },
        },
      },
    });

    pipeline.push({
      $project: {
        contracts: 0,
      },
    });

    pipeline.push({
      $sort: {
        [sort_by]: sort_order === "ASC" ? 1 : -1,
      },
    });

    const tenants: any[] = await Repository.TenantRepo.listTenants(pipeline);

    const formattedData = tenants.map((tenant) => ({
      "Full Name": tenant.fullName,
      Email: tenant.email,
      Phone: tenant.phoneNumber,
      "No of CTR": tenant.totalContracts,
      Contracts: tenant.contractNames?.join(", ") || "-",
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Tenants");

    const buffer = XLSX.write(workbook, {
      type: "buffer",
      bookType: "xlsx",
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );

    res.setHeader("Content-Disposition", "attachment; filename=tenants.xlsx");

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
