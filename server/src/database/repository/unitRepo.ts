import mongoose, { PipelineStage } from "mongoose";
import { Unit, IUnit } from "../../database/models/unit";

interface CreateUnitDTO {
  property: mongoose.Types.ObjectId;
  unitNumber: string;
  status: "1" | "2" | "3";
  isDeleted?: number;
}

async function bulkCreateUnits(
  propertyId: mongoose.Types.ObjectId,
  totalUnits: number,
  startFrom: number = 1,
  status: "1" | "2" | "3" = "1"
): Promise<IUnit[]> {
  const units: CreateUnitDTO[] = Array.from(
    { length: totalUnits },
    (_, i) => ({
      property: propertyId,
      unitNumber: status === "3" ? `External Unit ${startFrom + i}` : `Unit ${startFrom + i}`,
      status: status,
      isDeleted: 0
    })
  );

  return (await Unit.insertMany(units)) as unknown as IUnit[];
}

async function editUnit(
  id: string,
  updates: Partial<CreateUnitDTO>  | Record<string, unknown>
): Promise<IUnit | null> {
  return Unit.findByIdAndUpdate(id, updates, { returnDocument: 'after'}).lean().exec();
}

async function deleteUnitsByProperty(
  propertyId: mongoose.Types.ObjectId
): Promise<void> {
  await Unit.deleteMany({ property: propertyId });
}

async function softDeleteUnitsByProperty(
  propertyId: mongoose.Types.ObjectId
): Promise<void> {
  await Unit.updateMany(
    { property: propertyId}, 
    { $set: { isDeleted: 1 } }
  );
}

async function getSingleUnit(
  filter: Record<string, unknown>,
  selectFields: string = ""
): Promise<IUnit | null> {
  let query = Unit.findOne(filter).lean();
  if (selectFields) query = query.select(selectFields);
  return query.exec();
}

async function listUnits<T = IUnit>(pipeline: PipelineStage[]): Promise<T[]> {
  return Unit.aggregate<T>(pipeline).exec();
}

async function getUnitsByProperty(propertyId: mongoose.Types.ObjectId): Promise<IUnit[]> {
  return await Unit.find({ property: propertyId, isDeleted: { $ne: 1 } });
}



export default {
  bulkCreateUnits,
  deleteUnitsByProperty,
  softDeleteUnitsByProperty,
  getSingleUnit,
  editUnit,
  listUnits,
  getUnitsByProperty
};