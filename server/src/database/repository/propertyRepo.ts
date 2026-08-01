import { Property, IProperty, CreatePropertyDTO  } from "../../database/models/property";
import mongoose, { PipelineStage } from "mongoose";


async function createProperty(data: CreatePropertyDTO): Promise<IProperty> {
  const property = await Property.create(data);
  return property;
}

async function editProperty(
  id: string,
  updates: Partial<CreatePropertyDTO>  | Record<string, unknown>
): Promise<IProperty | null> {
  return Property.findByIdAndUpdate(id, updates, { returnDocument: 'after' }).lean().exec();
}

async function getSingleProperty(
  filter: Record<string, unknown>,
  selectFields: string = ""
): Promise<IProperty | null> {
  let query = Property.findOne(filter).lean();
  if (selectFields) query = query.select(selectFields);
  return query.exec();
}

async function listProperties<T = IProperty>(pipeline: PipelineStage[]): Promise<T[]> {
  return Property.aggregate<T>(pipeline).exec();
}

export default {
  createProperty,
  editProperty,
  getSingleProperty,
  listProperties
};