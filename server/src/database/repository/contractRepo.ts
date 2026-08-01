import { Contract, IContract, CreateContractDTO  } from "../models/contract";
import mongoose, { PipelineStage } from "mongoose";


async function createContract(data: CreateContractDTO): Promise<IContract> {
  const contract = await Contract.create(data);
  return contract;
}

async function listContracts<T = IContract>(pipeline: PipelineStage[]): Promise<T[]> {
  return Contract.aggregate<T>(pipeline).exec();
}

async function getSingleContract(
  filter: Record<string, unknown>,
  selectFields: string = ""
): Promise<IContract | null> {
  let query = Contract.findOne(filter)
    .populate("tenant")
    .populate("property")
    .populate("units.unit")
    .lean();
  if (selectFields) query = query.select(selectFields);
  return query.exec();
}

async function editContract(
  id: string,
  updates: Partial<CreateContractDTO>
): Promise<IContract | null> {
  return Contract.findByIdAndUpdate(id, updates, { returnDocument: 'after' }).lean().exec();
}


export default {
  createContract,
  listContracts,
  getSingleContract,
  editContract
};