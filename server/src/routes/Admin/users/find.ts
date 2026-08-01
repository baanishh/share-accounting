import express, { Request, Response } from "express";
import Repository from "../../../database/repository";
import mongoose from "mongoose";
import { IUser } from "../../../database/models/user";

const router = express.Router();

router.post("/all", async (req: Request, res: Response) => {
  try {
    const { search, sort_by, sort_order, page, limit } = req.body;
    const skip = (page - 1) * limit;

    const pipeline: mongoose.PipelineStage[] = [];

    if (search) {
      pipeline.push({
        $match: {
          $or: [
            { username: { $regex: search, $options: "i" } },
            { role: { $regex: search, $options: "i" } },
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

    interface UserFacet {
      data: IUser[];
      total: { count: number }[];
    }

    const [result] = await Repository.UserRepo.listUsers<UserFacet>(pipeline);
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
    res.status(500).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

export default router;
