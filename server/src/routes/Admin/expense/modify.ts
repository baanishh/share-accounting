import express, { Request, Response } from "express";
import Repository from "../../../database/repository";
import { createExpenseSchema } from "../../../validation/expense.validation";
import { validate } from "../../../middleware/validate.middleware";

const router = express.Router();

router.post(
  "/create",
  validate(createExpenseSchema),
  async (req: Request, res: Response) => {
    try {
      const { amount, description, date, property } = req.body;

      const expenseObj = {
        amount: Number(amount),
        description: description.trim(),
        date: new Date(date),
        property: property && property !== "" && property !== "null" && property !== "undefined" ? property : null,
        isDeleted: 0,
      };

      const expense = await Repository.expenseRepo.createExpense(expenseObj);

      res.status(200).json({
        success: true,
        message: "Expense created successfully",
        _id: expense._id,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: "Server error",
        error: (error as Error).message,
      });
    }
  }
);

router.post(
  "/update",
  validate(createExpenseSchema),
  async (req: Request, res: Response) => {
    try {
      const { id, amount, description, date, property } = req.body;

      const updates: Record<string, any> = {};
      if (amount !== undefined) updates.amount = Number(amount);
      if (description) updates.description = description.trim();
      if (date) updates.date = new Date(date);
      if (property !== undefined) {
        updates.property = property && property !== "" && property !== "null" && property !== "undefined" ? property : null;
      }

      const expense = await Repository.expenseRepo.editExpense(id, updates);

      if (expense) {
        res.status(200).json({
          success: true,
          message: "Expense updated successfully",
        });
      } else {
        res.status(400).json({
          success: false,
          message: "Expense not found",
        });
      }
    } catch (error) {
      res.status(400).json({
        success: false,
        message: "Server error",
        error: (error as Error).message,
      });
    }
  }
);

router.post("/delete", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const expense = await Repository.expenseRepo.editExpense(id, {
      isDeleted: 1,
    });
    if (expense) {
      res.status(200).json({
        success: true,
        message: "Expense deleted successfully",
      });
    } else {
      res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

export default router;
