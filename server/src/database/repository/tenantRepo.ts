import { Tenant, ITenant, CreateTenantDTO } from "../models/tenant";
import mongoose, { PipelineStage } from "mongoose";

async function createTenant(tenant: CreateTenantDTO): Promise<ITenant> {
  const newTenant = await Tenant.create(tenant);
  return newTenant;
}

async function checkFieldExists(
  fieldName: keyof ITenant,
  value: unknown,
  excludeId?: string
): Promise<boolean> {
  const query: Record<string, unknown> = { [fieldName]: value };
  if (excludeId) query._id = { $ne: new mongoose.Types.ObjectId(excludeId) };
  const existing = await Tenant.findOne(query);
  return existing !== null;
}

async function editTneant(
  id: string,
  updates: Partial<CreateTenantDTO>
): Promise<ITenant | null> {
  return Tenant.findByIdAndUpdate(id, updates, { returnDocument: 'after' }).lean().exec();
}

async function getSingleTenant(
  filter: Record<string, unknown>,
  selectFields: string = ""
): Promise<ITenant | null> {
  let query = Tenant.findOne(filter).lean();
  if (selectFields) query = query.select(selectFields);
  return query.exec();
}


async function listTenants<T = ITenant>(pipeline: PipelineStage[]): Promise<T[]> {
  return Tenant.aggregate<T>(pipeline).exec();
}

const exportObject = {
  createTenant,
  checkFieldExists,
  editTneant,
  getSingleTenant,
  listTenants
}

export default exportObject