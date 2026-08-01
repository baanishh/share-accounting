import { Payment , CreatePaymentDTO , IPayment  } from "../models/payment";
import mongoose, { PipelineStage } from "mongoose";

async function createPayment(data: CreatePaymentDTO): Promise<IPayment> {
  const payment = await Payment.create(data);
  return payment;
}

async function listPayments<T = IPayment>(pipeline: PipelineStage[]): Promise<T[]> {
  return Payment.aggregate<T>(pipeline).exec();
}


async function getSinglePayment(
  filter: Record<string, unknown>
): Promise<IPayment | null> {
  return Payment.findOne(filter)
    .populate({
      path: "contract",
      select: "startDate endDate rentAmount paymentFrequency vatEnabled vatMode vatAmount totalAmount status securityDeposit securityDepositDate securityDepositStatus securityDepositBalance adminFee adminFeeDate adminFeeStatus adminFeeBalance facilities unitPrice totalMonths description contractName units",
      populate: [
        {
          path: "tenant",
          select: "fullName email phoneNumber",
        },
        {
          path: "property",
          select: "propertyName",
        },
      ],
    })
    .lean()
    .exec();
}


async function updatePaymentByContract(
  contractId: string,
  updates: Partial<CreatePaymentDTO>
): Promise<IPayment | null> {
  return Payment.findOneAndUpdate(
    { contract: new mongoose.Types.ObjectId(contractId) },
    updates,
    { returnDocument: 'after' }
  ).lean().exec();
}

async function deletePaymentByContract(
  contractId: string
): Promise<any> {
  return Payment.deleteOne({ contract: new mongoose.Types.ObjectId(contractId) }).exec();
}


export default {
  createPayment,
  listPayments,
  getSinglePayment,
  updatePaymentByContract,
  deletePaymentByContract
};