import express, { Request, Response } from "express";
import Repository from "../../../database/repository";
import mongoose from "mongoose";
import { IProperty } from "../../../database/models/property";
import { IUnit } from "../../../database/models/unit";
import ExcelJS from "exceljs";
import * as XLSX from "xlsx";

const router = express();

router.post("/single", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const property = await Repository.propertyRepo.getSingleProperty({
      _id: new mongoose.Types.ObjectId(id),
    });

    if (property) {
      res.status(200).json({ success: true, data: property });
    } else {
      res.status(400).json({ success: false, message: "Property not found" });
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
        from: "units",
        let: { propertyId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$property", "$$propertyId"] },
                  { $ne: ["$isDeleted", 1] },
                ],
              },
            },
          },
          {
            $group: {
              _id: null,
              totalUnits: { $sum: 1 },
              vacantUnits: {
                $sum: { $cond: [{ $eq: ["$status", "1"] }, 1, 0] },
              },
              rentedUnits: {
                $sum: { $cond: [{ $eq: ["$status", "2"] }, 1, 0] },
              },
            },
          },
        ],
        as: "unitStats",
      },
    });

    pipeline.push({
      $lookup: {
        from: "contracts",
        let: { propertyId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$property", "$$propertyId"] },
                  { $ne: ["$isDeleted", 1] },
                ],
              },
            },
          },
          {
            $group: {
              _id: null,
              totalContracts: { $sum: 1 },
            },
          },
        ],
        as: "contractStats",
      },
    });

    pipeline.push({
      $addFields: {
        totalUnits: {
          $ifNull: [{ $arrayElemAt: ["$unitStats.totalUnits", 0] }, 0],
        },
        vacantUnits: {
          $ifNull: [{ $arrayElemAt: ["$unitStats.vacantUnits", 0] }, 0],
        },
        rentedUnits: {
          $ifNull: [{ $arrayElemAt: ["$unitStats.rentedUnits", 0] }, 0],
        },
        totalContracts: {
          $ifNull: [{ $arrayElemAt: ["$contractStats.totalContracts", 0] }, 0],
        },
        typeLabel: {
          $switch: {
            branches: [
              { case: { $eq: ["$propertyType", 0] }, then: "Labour Camp" },
              { case: { $eq: ["$propertyType", 1] }, then: "Studio" },
              { case: { $eq: ["$propertyType", 2] }, then: "Villa - 1 BHK" },
              { case: { $eq: ["$propertyType", 3] }, then: "Villa - 2 BHK" },
              { case: { $eq: ["$propertyType", 4] }, then: "Villa - Studio" },
              { case: { $eq: ["$propertyType", 5] }, then: "Flat - 2 BHK" },
              { case: { $eq: ["$propertyType", 6] }, then: "Flat - Studio" },
              { case: { $eq: ["$propertyType", 7] }, then: "Flat - 1BHK" },
            ],
            default: "Unknown",
          },
        },
      },
    });

    pipeline.push({
      $project: {
        unitStats: 0,
        contractStats: 0,
      },
    });

    if (search) {
      const numericSearch = Number(search);
      const isNumeric = !isNaN(numericSearch) && search.trim() !== "";

      pipeline.push({
        $match: {
          $or: [
            { propertyName: { $regex: search, $options: "i" } },
            { location: { $regex: search, $options: "i" } },
            { ownerName: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } },
            { typeLabel: { $regex: search, $options: "i" } },
            ...(isNumeric
              ? [
                  { totalUnits: numericSearch },
                  { vacantUnits: numericSearch },
                  { rentedUnits: numericSearch },
                  { totalContracts: numericSearch },
                ]
              : []),
          ],
        },
      });
    }

    pipeline.push({
      $sort: {
        [sort_by && sort_by !== "default" ? sort_by : "createdAt"]: sort_order === "ASC" ? 1 : -1,
      },
    });

    pipeline.push({
      $facet: {
        data: [{ $skip: skip }, { $limit: limit }],
        total: [{ $count: "count" }],
      },
    });

    interface PropertyFacet {
      data: (IProperty & {
        totalUnits: number;
        vacantUnits: number;
        rentedUnits: number;
        totalContracts: number;
        typeLabel: string;
      })[];
      total: { count: number }[];
    }

    const [result] =
      await Repository.propertyRepo.listProperties<PropertyFacet>(pipeline);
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

router.post("/list/units", async (req: Request, res: Response) => {
  try {
    const { search, sort_by, sort_order, page, limit, property, status } =
      req.body;
    const skip = (page - 1) * limit;
    const pipeline: mongoose.PipelineStage[] = [];

    pipeline.push({
      $match: {
        isDeleted: { $ne: 1 },
        property: new mongoose.Types.ObjectId(property),
        ...(status && { status }),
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
      $lookup: {
        from: "contracts",
        let: { unitId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $in: ["$$unitId", "$units.unit"],
              },
            },
          },
          { $limit: 1 },
        ],
        as: "contract",
      },
    });
    pipeline.push({
      $unwind: {
        path: "$contract",
        preserveNullAndEmptyArrays: true,
      },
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
      $unwind: {
        path: "$tenant",
        preserveNullAndEmptyArrays: true,
      },
    });

    pipeline.push({
      $addFields: {
        contractLabel: {
          $cond: {
            if: { $ne: ["$contract", null] },
            then: "$contract.contractName",
            else: null,
          },
        },
        tenantName: {
          $cond: {
            if: { $ne: ["$tenant", null] },
            then: {
              $trim: {
                input: {
                  $arrayElemAt: [{ $split: ["$tenant.fullName", " "] }, 0],
                },
              },
            },
            else: null,
          },
        },
        // NEW: human readable status label
        statusLabel: {
          $switch: {
            branches: [
              { case: { $eq: ["$status", "1"] }, then: "Available" },
              { case: { $eq: ["$status", "2"] }, then: "Occupied" },
            ],
            default: "Unknown",
          },
        },
        // NEW: natural sort helper
        unitNumberInt: {
          $let: {
            vars: {
              numberStr: {
                $cond: {
                  if: { $regexMatch: { input: "$unitNumber", regex: "^Unit\\s+\\d+" } },
                  then: { $replaceAll: { input: "$unitNumber", find: "Unit ", replacement: "" } },
                  else: "$unitNumber",
                },
              },
            },
            in: {
              $convert: {
                input: "$$numberStr",
                to: "int",
                onError: 999999,
                onNull: 999999,
              },
            },
          },
        },
      },
    });

    // NEW: search moved here after $addFields
    if (search) {
      const numericSearch = Number(search);
      const isNumeric = !isNaN(numericSearch) && search.trim() !== "";

      pipeline.push({
        $match: {
          $or: [
            { unitNumber: { $regex: search, $options: "i" } },
            { statusLabel: { $regex: search, $options: "i" } }, // "Available" or "Occupied"
            { contractLabel: { $regex: search, $options: "i" } },
            { tenantName: { $regex: search, $options: "i" } },
            ...(isNumeric
              ? [{ capacity: numericSearch }, { occupiedCount: numericSearch }]
              : []),
          ],
        },
      });
    }

    let sortStage: any = {};
    if (sort_by === "unitNumber") {
      sortStage = { unitNumberInt: sort_order === "DESC" ? -1 : 1 };
    } else if (!sort_by || sort_by === "default") {
      sortStage = { unitNumberInt: 1 };
    } else {
      sortStage = { [sort_by]: sort_order === "ASC" ? 1 : -1 };
    }

    pipeline.push({
      $sort: sortStage,
    });

    pipeline.push({
      $project: {
        _id: 1,
        unitNumber: 1,
        capacity: 1,
        occupiedCount: 1,
        status: 1,
        statusLabel: 1, // NEW
        createdAt: 1,
        updatedAt: 1,
        property: 1,
        contractLabel: "$contract.contractName",
        tenantName: 1,
        contractId: "$contract._id",
        facilities: "$contract.facilities",
      },
    });

    pipeline.push({
      $facet: {
        data: [{ $skip: skip }, { $limit: limit }],
        total: [{ $count: "count" }],
      },
    });

    interface UnitFacet {
      data: IUnit[];
      total: { count: number }[];
    }

    const [result] = await Repository.unitRepo.listUnits<UnitFacet>(pipeline);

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
            { propertyName: { $regex: search, $options: "i" } },
            { location: { $regex: search, $options: "i" } },
            { ownerName: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } },
          ],
        },
      });
    }

    pipeline.push({
      $lookup: {
        from: "units",
        let: { propertyId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$property", "$$propertyId"] },
                  { $ne: ["$isDeleted", 1] },
                ],
              },
            },
          },
          {
            $group: {
              _id: null,
              totalUnits: { $sum: 1 },
              vacantUnits: {
                $sum: { $cond: [{ $eq: ["$status", "1"] }, 1, 0] },
              },
              rentedUnits: {
                $sum: { $cond: [{ $eq: ["$status", "2"] }, 1, 0] },
              },
            },
          },
        ],
        as: "unitStats",
      },
    });

    pipeline.push({
      $lookup: {
        from: "contracts",
        let: { propertyId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$property", "$$propertyId"] },
                  { $ne: ["$isDeleted", 1] },
                ],
              },
            },
          },
          {
            $group: {
              _id: null,
              totalContracts: { $sum: 1 },
            },
          },
        ],
        as: "contractStats",
      },
    });

    pipeline.push({
      $addFields: {
        totalUnits: {
          $ifNull: [{ $arrayElemAt: ["$unitStats.totalUnits", 0] }, 0],
        },
        vacantUnits: {
          $ifNull: [{ $arrayElemAt: ["$unitStats.vacantUnits", 0] }, 0],
        },
        rentedUnits: {
          $ifNull: [{ $arrayElemAt: ["$unitStats.rentedUnits", 0] }, 0],
        },
        totalContracts: {
          $ifNull: [{ $arrayElemAt: ["$contractStats.totalContracts", 0] }, 0], // NEW
        },
      },
    });

    pipeline.push({
      $project: {
        unitStats: 0,
        contractStats: 0,
      },
    });

    pipeline.push({
      $sort: {
        [sort_by]: sort_order === "ASC" ? 1 : -1,
      },
    });

    const properties: any[] =
      await Repository.propertyRepo.listProperties(pipeline);

    const PROPERTY_TYPE_MAP: Record<number, string> = {
      0: "Labour Camp",
      1: "Studio",
      2: "Villa - 1 BHK",
      3: "Villa - 2 BHK",
      4: "Villa - Studio",
      5: "Flat - 2 BHK",
      6: "Flat - Studio",
      7: "Flat - 1 BHK",
    };

    const formattedData = properties.map((property) => ({
      Property: property.propertyName,
      Type: PROPERTY_TYPE_MAP[Number(property.propertyType)] || "Unknown",
      Location: property.location,
      Units: property.totalUnits,
      Rented: property.rentedUnits,
      Vacant: property.vacantUnits,
      "No of CTR": property.totalContracts, // NEW
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Properties");

    const buffer = XLSX.write(workbook, {
      type: "buffer",
      bookType: "xlsx",
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=properties.xlsx",
    );

    res.send(buffer);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Excel download failed",
      error: (error as Error).message,
    });
  }
});


router.post("/download/units", async (req: Request, res: Response) => {
  try {
    const {
      search,
      sort_by = "createdAt",
      sort_order = "DESC",
      from_date,
      to_date,
      property,
      status,
    } = req.body;

    const pipeline: mongoose.PipelineStage[] = [];

    pipeline.push({
      $match: {
        isDeleted: { $ne: 1 },
        ...(property && { property: new mongoose.Types.ObjectId(property) }),
        ...(status && { status }),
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
      $lookup: {
        from: "contracts",
        let: { unitId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $in: ["$$unitId", "$units.unit"],
              },
            },
          },
          { $limit: 1 },
        ],
        as: "contract",
      },
    });
    pipeline.push({
      $unwind: {
        path: "$contract",
        preserveNullAndEmptyArrays: true,
      },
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
      $unwind: {
        path: "$tenant",
        preserveNullAndEmptyArrays: true,
      },
    });

    pipeline.push({
      $addFields: {
        contractLabel: {
          $cond: {
            if: { $ne: ["$contract", null] },
            then: "$contract.contractName",
            else: null,
          },
        },
        tenantName: {
          $cond: {
            if: { $ne: ["$tenant", null] },
            then: {
              $trim: {
                input: {
                  $arrayElemAt: [{ $split: ["$tenant.fullName", " "] }, 0],
                },
              },
            },
            else: null,
          },
        },
        statusLabel: {
          $switch: {
            branches: [
              { case: { $eq: ["$status", "1"] }, then: "Available" },
              { case: { $eq: ["$status", "2"] }, then: "Occupied" },
            ],
            default: "Unknown",
          },
        },
      },
    });

    if (search) {
      const numericSearch = Number(search);
      const isNumeric = !isNaN(numericSearch) && search.trim() !== "";

      pipeline.push({
        $match: {
          $or: [
            { unitNumber: { $regex: search, $options: "i" } },
            { statusLabel: { $regex: search, $options: "i" } },
            { contractLabel: { $regex: search, $options: "i" } },
            { tenantName: { $regex: search, $options: "i" } },
            ...(isNumeric
              ? [{ capacity: numericSearch }, { occupiedCount: numericSearch }]
              : []),
          ],
        },
      });
    }

    pipeline.push({
      $sort: {
        [sort_by]: sort_order === "ASC" ? 1 : -1,
      },
    });

    const units: any[] = await Repository.unitRepo.listUnits(pipeline);

    const formattedData = units.map((unit) => ({
      "Unit Number": unit.unitNumber,
      Property: unit.property?.propertyName || "-",
      Capacity: unit.capacity ?? "-",
      "Occupied Count": unit.occupiedCount ?? "-",
      Status: unit.statusLabel || "-",
      "Contract Name": unit.contractLabel || "-",
      Tenant: unit.tenantName || "-",
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Units");

    const buffer = XLSX.write(workbook, {
      type: "buffer",
      bookType: "xlsx",
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=units.xlsx",
    );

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
