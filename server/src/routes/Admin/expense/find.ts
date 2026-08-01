import express, { Request, Response } from "express";
import Repository from "../../../database/repository";
import mongoose from "mongoose";
import { IExpense } from "../../../database/models/expense";
import * as XLSX from "xlsx";

const router = express.Router();

router.post("/list", async (req: Request, res: Response) => {
  try {
    const { search, sort_by, sort_order, page, limit, property_id, date } =
      req.body;
    const skip = (page - 1) * limit;

    const pipeline: mongoose.PipelineStage[] = [];

    const matchStage: any = { isDeleted: { $ne: 1 } };
    if (property_id) {
      if (property_id === "other" || property_id === "none") {
        matchStage.property = { $eq: null };
      } else {
        matchStage.property = new mongoose.Types.ObjectId(property_id);
      }
    }

    if (date) {
      if (date.includes("-")) {
        const [year, month] = date.split("-").map(Number);
        if (year && month) {
          const start = new Date(year, month - 1, 1);
          const end = new Date(year, month, 0, 23, 59, 59, 999);
          matchStage.date = { $gte: start, $lte: end };
        }
      } else if (date.length === 4) {
        const year = Number(date);
        if (year) {
          const start = new Date(year, 0, 1);
          const end = new Date(year, 12, 0, 23, 59, 59, 999);
          matchStage.date = { $gte: start, $lte: end };
        }
      }
    }
    pipeline.push({ $match: matchStage });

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
        dateStr: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
      },
    });

    if (search) {
      pipeline.push({
        $match: {
          $or: [
            { description: { $regex: search, $options: "i" } },
            { "property.propertyName": { $regex: search, $options: "i" } },
            { dateStr: { $regex: search, $options: "i" } },
            {
              $expr: {
                $regexMatch: {
                  input: { $toString: "$amount" },
                  regex: search,
                  options: "i",
                },
              },
            },
          ],
        },
      });
    }

    pipeline.push({
      $sort: {
        [sort_by && sort_by !== "default" ? sort_by : "date"]: sort_order === "ASC" ? 1 : -1,
      },
    });

    pipeline.push({
      $facet: {
        data: [
          {
            $skip: skip,
          },
          {
            $limit: limit,
          },
          {
            $project: {
              _id: 1,
              amount: 1,
              description: 1,
              date: {
                $dateToString: {
                  format: "%Y-%m-%d",
                  date: "$date",
                },
              },
              property: {
                _id: "$property._id",
                propertyName: "$property.propertyName",
              },
              isDeleted: 1,
              createdAt: 1,
              updatedAt: 1,
            },
          },
        ],
        total: [
          {
            $count: "count",
          },
        ],
        totalAmount: [
          {
            $group: {
              _id: null,
              total: { $sum: "$amount" },
            },
          },
        ],
      },
    });

    interface ExpenseFacet {
      data: (IExpense & { property: any })[];
      total: { count: number }[];
      totalAmount: { total: number }[];
    }

    const [result] =
      await Repository.expenseRepo.listExpenses<ExpenseFacet>(pipeline);
    const total = result?.total?.[0]?.count ?? 0;
    const totalAmount = result?.totalAmount?.[0]?.total ?? 0;

    res.status(200).json({
      success: true,
      data: result?.data ?? [],
      meta: {
        total,
        totalAmount,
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

router.post("/property-expense", async (req: Request, res: Response) => {
  try {
    const {
      search,
      sort_by,
      sort_order,
      page = 1,
      limit = 10,
      date,
    } = req.body;
    const skip = (Math.max(1, page) - 1) * Math.min(100, limit);

    const pipeline: mongoose.PipelineStage[] = [];

    pipeline.push({
      $match: {
        isDeleted: { $ne: 1 },
      },
    });

    const expenseMatch: any = { isDeleted: { $ne: 1 } };
    if (date) {
      if (date.includes("-")) {
        const [year, month] = date.split("-").map(Number);
        const start = new Date(year, month - 1, 1);
        const end = new Date(year, month, 0, 23, 59, 59, 999);
        expenseMatch.date = { $gte: start, $lte: end };
      } else if (date.length === 4) {
        const year = Number(date);
        const start = new Date(year, 0, 1);
        const end = new Date(year, 12, 0, 23, 59, 59, 999);
        expenseMatch.date = { $gte: start, $lte: end };
      }
    }

    pipeline.push({
      $lookup: {
        from: "expenses",
        localField: "_id",
        foreignField: "property",
        pipeline: [
          {
            $match: expenseMatch,
          },
        ],
        as: "expenses",
      },
    });

    pipeline.push({
      $addFields: {
        totalExpense: {
          $sum: "$expenses.amount",
        },
      },
    });

    pipeline.push({
      $addFields: {
        totalExpenseStr: { $toString: "$totalExpense" },
        totalUnitsStr: { $toString: { $ifNull: ["$totalUnits", 0] } },
      },
    });

    if (search) {
      pipeline.push({
        $match: {
          $or: [
            {
              propertyName: {
                $regex: search,
                $options: "i",
              },
            },
            {
              totalExpenseStr: {
                $regex: search,
                $options: "i",
              },
            },
            {
              totalUnitsStr: {
                $regex: search,
                $options: "i",
              },
            },
          ],
        },
      });
    }

    pipeline.push({
      $sort: {
        [sort_by || "propertyName"]: sort_order === "ASC" ? 1 : -1,
      },
    });

    pipeline.push({
      $facet: {
        data: [
          {
            $skip: skip,
          },
          {
            $limit: limit,
          },
          {
            $project: {
              propertyName: 1,
              totalUnits: 1,
              totalExpense: 1,
              _id: 1,
            },
          },
        ],
        total: [
          {
            $count: "count",
          },
        ],
      },
    });

    const [result]: any =
      await Repository.propertyRepo.listProperties(pipeline);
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
      sort_by = "date",
      sort_order = "DESC",
      from_date,
      to_date,
      property_id,
      date,
    } = req.body;

    const pipeline: mongoose.PipelineStage[] = [];

    const matchStage: any = { isDeleted: { $ne: 1 } };
    if (property_id) {
      if (property_id === "other" || property_id === "none") {
        matchStage.property = { $eq: null };
      } else {
        matchStage.property = new mongoose.Types.ObjectId(property_id);
      }
    }

    if (date) {
      if (date.includes("-")) {
        const [year, month] = date.split("-").map(Number);
        const start = new Date(year, month - 1, 1);
        const end = new Date(year, month, 0, 23, 59, 59, 999);
        matchStage.date = { $gte: start, $lte: end };
      } else if (date.length === 4) {
        const year = Number(date);
        const start = new Date(year, 0, 1);
        const end = new Date(year, 12, 0, 23, 59, 59, 999);
        matchStage.date = { $gte: start, $lte: end };
      }
    } else if (from_date || to_date) {
      const dateFilter: any = {};
      if (from_date) dateFilter.$gte = new Date(from_date);
      if (to_date) {
        const toDate = new Date(to_date);
        toDate.setHours(23, 59, 59, 999);
        dateFilter.$lte = toDate;
      }
      matchStage.date = dateFilter;
    }

    pipeline.push({ $match: matchStage });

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
        dateStr: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
      },
    });

    if (search) {
      pipeline.push({
        $match: {
          $or: [
            { description: { $regex: search, $options: "i" } },
            { "property.propertyName": { $regex: search, $options: "i" } },
            { dateStr: { $regex: search, $options: "i" } },
            {
              $expr: {
                $regexMatch: {
                  input: { $toString: "$amount" },
                  regex: search,
                  options: "i",
                },
              },
            },
          ],
        },
      });
    }

    pipeline.push({
      $sort: {
        [sort_by]: sort_order === "ASC" ? 1 : -1,
      },
    });

    const expenses: any[] = await Repository.expenseRepo.listExpenses(pipeline);

    const formattedData = expenses.map((expense) => ({
      Date: new Date(expense.date).toLocaleDateString(),
      Property: expense.property?.propertyName || "-",
      Amount: expense.amount,
      Description: expense.description,
    }));

    const totalAmount = expenses.reduce(
      (sum, exp) => sum + (exp.amount || 0),
      0,
    );
    formattedData.push({
      Date: "Total",
      Property: "",
      Amount: totalAmount,
      Description: "",
    });

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Expenses");

    const buffer = XLSX.write(workbook, {
      type: "buffer",
      bookType: "xlsx",
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader("Content-Disposition", "attachment; filename=expenses.xlsx");

    res.send(buffer);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Excel download failed",
      error: (error as Error).message,
    });
  }
});

router.post("/property-expense-download", async (req: Request, res: Response) => {
  try {
    const {
      search,
      sort_by,
      sort_order,
      date,
    } = req.body;

    const pipeline: mongoose.PipelineStage[] = [];

    pipeline.push({
      $match: {
        isDeleted: { $ne: 1 },
      },
    });

    const expenseMatch: any = { isDeleted: { $ne: 1 } };
    if (date) {
      if (date.includes("-")) {
        const [year, month] = date.split("-").map(Number);
        const start = new Date(year, month - 1, 1);
        const end = new Date(year, month, 0, 23, 59, 59, 999);
        expenseMatch.date = { $gte: start, $lte: end };
      } else if (date.length === 4) {
        const year = Number(date);
        const start = new Date(year, 0, 1);
        const end = new Date(year, 12, 0, 23, 59, 59, 999);
        expenseMatch.date = { $gte: start, $lte: end };
      }
    }

    pipeline.push({
      $lookup: {
        from: "expenses",
        localField: "_id",
        foreignField: "property",
        pipeline: [
          {
            $match: expenseMatch,
          },
        ],
        as: "expenses",
      },
    });

    pipeline.push({
      $addFields: {
        totalExpense: {
          $sum: "$expenses.amount",
        },
      },
    });

    pipeline.push({
      $addFields: {
        totalExpenseStr: { $toString: "$totalExpense" },
        totalUnitsStr: { $toString: { $ifNull: ["$totalUnits", 0] } },
      },
    });

    if (search) {
      pipeline.push({
        $match: {
          $or: [
            {
              propertyName: {
                $regex: search,
                $options: "i",
              },
            },
            {
              totalExpenseStr: {
                $regex: search,
                $options: "i",
              },
            },
            {
              totalUnitsStr: {
                $regex: search,
                $options: "i",
              },
            },
          ],
        },
      });
    }

    pipeline.push({
      $sort: {
        [sort_by || "propertyName"]: sort_order === "ASC" ? 1 : -1,
      },
    });

    const properties: any[] = await Repository.propertyRepo.listProperties(pipeline);

    const formattedData = properties.map((p: any) => ({
      Property: p.propertyName,
      "No of Units": p.totalUnits || 0,
      "Total Expense": p.totalExpense || 0,
    }));

    const totalExpenseSum = properties.reduce(
      (sum, p: any) => sum + (p.totalExpense || 0),
      0,
    );
    formattedData.push({
      Property: "Total",
      "No of Units": "",
      "Total Expense": totalExpenseSum,
    });

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Property Wise Expenses");

    const buffer = XLSX.write(workbook, {
      type: "buffer",
      bookType: "xlsx",
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader("Content-Disposition", "attachment; filename=property_wise_expenses.xlsx");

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
