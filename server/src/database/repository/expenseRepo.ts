import { Expense, IExpense, CreateExpenseDTO } from "../../database/models/expense";
import { PipelineStage } from "mongoose";

async function createExpense(data: CreateExpenseDTO): Promise<IExpense> {
  const expense = await Expense.create(data);
  return expense;
}

async function editExpense(
  id: string,
  updates: Partial<CreateExpenseDTO> | Record<string, unknown>
): Promise<IExpense | null> {
  return Expense.findByIdAndUpdate(id, updates, { returnDocument: 'after' }).lean().exec();
}

async function getSingleExpense(
  filter: Record<string, unknown>,
  selectFields: string = ""
): Promise<IExpense | null> {
  let query = Expense.findOne(filter).lean();
  if (selectFields) query = query.select(selectFields);
  return query.exec();
}

async function listExpenses<T = IExpense>(pipeline: PipelineStage[]): Promise<T[]> {
  return Expense.aggregate<T>(pipeline).exec();
}

export default {
  createExpense,
  editExpense,
  getSingleExpense,
  listExpenses
};
