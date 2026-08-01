import express, { Request, Response } from "express";
import Repository from "../../../database/repository";
import mongoose from "mongoose";
import { createContractSchema } from "../../../validation/contract.validation";
import { validate } from "../../../middleware/validate.middleware";
import { generatePaymentRecord } from "../../../utlis/generatePayments";
import { CreateContractDTO } from "../../../database/models/contract";
import { IInstallment, IPayment } from "../../../database/models/payment";
import { format } from "date-fns";

const router = express();

function calculateTotalMonths(startDate: Date | string, endDate: Date | string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  if (days >= 26) {
    months += 1;
  }

  if (months >= 12) {
    years += Math.floor(months / 12);
    months = months % 12;
  }

  return years * 12 + months;
}

router.post(
  "/create",
  validate(createContractSchema),
  async (req: Request, res: Response) => {
    try {
      const {
        tenant_id,
        full_name,
        phone_number,
        address,
        email,
        property_id,
        units,
        start_date,
        end_date,
        rent_amount,
        security_deposit,
        admin_fee,
        payment_frequency,
        vat_enabled,
        vat_mode,
        remarks,
        facilities,
      } = req.body;

      let tenantId: string;

      if (tenant_id) {
        const existingTenant = await Repository.TenantRepo.getSingleTenant(
          { _id: tenant_id, isDeleted: 0 },
          "_id",
        );
        if (existingTenant) {
          tenantId = existingTenant._id.toString();
        } else {
          return res
            .status(400)
            .json({ success: false, message: "Tenant not found" });
        }
      } else {
        const newTenant = await Repository.TenantRepo.createTenant({
          fullName: full_name.trim(),
          phoneNumber: phone_number.trim(),
          address: address?.trim(),
          email: email?.trim(),
          isDeleted: 0,
        });
        tenantId = newTenant._id.toString();
      }

      for (const item of units) {
        const unit = await Repository.unitRepo.getSingleUnit(
          { _id: item.unit_id, isDeleted: 0 },
          "_id",
        );
        if (!unit) {
          return res.status(400).json({
            success: false,
            message: `Unit ${item.unit_id} not found`,
          });
        }
      }

      const status: "2" | "1" = new Date(start_date) > new Date() ? "2" : "1";

      const totalMonths = calculateTotalMonths(start_date, end_date);

      const totalAmount = rent_amount;
      const vatAmount = vat_enabled ? +((Number(rent_amount) + (Number(admin_fee) || 0)) * 0.05).toFixed(2) : 0;
      const resolvedVatMode: "upfront" | "installment" | undefined = vat_enabled
        ? (vat_mode ?? "upfront")
        : undefined;

      const unitPricePerMonth = +(totalAmount / totalMonths).toFixed(2);
      const noOfUnits = units.length;
      const fmt = (val: number) => val.toFixed(2);
      const description = `Rent for ${noOfUnits} Service unit${noOfUnits > 1 ? "s" : ""} @${fmt(unitPricePerMonth)} Date: ${format(new Date(start_date), "MMM yyyy")} - ${format(new Date(end_date), "MMM yyyy")} IN MW4`;

      const tenantFirstName = (
        tenant_id
          ? ((
              await Repository.TenantRepo.getSingleTenant(
                { _id: tenant_id, isDeleted: 0 },
                "fullName",
              )
            )?.fullName ?? "")
          : (full_name ?? "")
      )
        .trim()
        .split(" ")[0];

      const propertyDoc = await Repository.propertyRepo.getSingleProperty(
        { _id: property_id },
        "propertyName",
      );

      if (!propertyDoc) {
        return res.status(400).json({
          success: false,
          message: "Property not found",
        });
      }
      const contractName = `CTR-${tenantFirstName}-${propertyDoc.propertyName.trim().split(" ")[0]}`;
      const contractObj = {
        tenant: tenantId,
        property: property_id,
        units: units.map((item: { unit_id: string }) => ({
          unit: item.unit_id,
        })),
        startDate: new Date(start_date),
        endDate: new Date(end_date),
        rentAmount: rent_amount,
        securityDeposit: security_deposit,
        adminFee: admin_fee,
        paymentFrequency: payment_frequency,
        status,
        vatEnabled: vat_enabled,
        vatAmount: vat_enabled ? vatAmount : undefined,
        vatMode: resolvedVatMode,
        totalAmount,
        remarks,
        facilities,
        unitPrice: unitPricePerMonth,
        totalMonths,
        description,
        contractName,
      };

      const newContract =
        await Repository.contractRepo.createContract(contractObj);

      const paymentRecord = generatePaymentRecord({
        contractId: newContract._id.toString(),
        startDate: new Date(start_date),
        endDate: new Date(end_date),
        rentAmount: rent_amount,
        paymentFrequency: Number(payment_frequency),
        vatEnabled: vat_enabled,
        vatMode: resolvedVatMode,
        adminFee: admin_fee,
        securityDeposit: security_deposit,
      });

      await Repository.paymentRepo.createPayment(paymentRecord);

      for (const item of units) {
        await Repository.unitRepo.editUnit(item.unit_id, { status: "2" });
      }

      res.status(200).json({
        success: true,
        message: "Contract created successfully",
        _id: newContract._id,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: "Server error",
        error: (error as Error).message,
      });
    }
  },
);

router.post("/edit", async (req: Request, res: Response) => {
  try {
    const {
      contract_id,
      security_deposit,
      security_deposit_date,
      security_deposit_status,
      security_deposit_balance,
      admin_fee,
      admin_fee_date,
      admin_fee_status,
      admin_fee_balance,
      total_amount,
      installment_dates,
    } = req.body;

    if (!contract_id) {
      return res.status(400).json({
        success: false,
        message: "contract_id is required",
      });
    }

    const existingContract = await Repository.contractRepo.getSingleContract({
      _id: new mongoose.Types.ObjectId(contract_id),
    });

    if (!existingContract) {
      return res.status(400).json({
        success: false,
        message: "Contract not found",
      });
    }

    const existingPayment = await Repository.paymentRepo.getSinglePayment({
      contract: new mongoose.Types.ObjectId(contract_id),
    });

    if (!existingPayment) {
      return res.status(400).json({
        success: false,
        message: "Payment not found",
      });
    }

    const contractUpdateData: Partial<CreateContractDTO> = {};
    if (security_deposit !== undefined)
      contractUpdateData.securityDeposit = security_deposit;
    if (security_deposit_date !== undefined)
      contractUpdateData.securityDepositDate = new Date(security_deposit_date);
    if (security_deposit_status !== undefined)
      contractUpdateData.securityDepositStatus = security_deposit_status;
    if (security_deposit_balance !== undefined)
      contractUpdateData.securityDepositBalance = security_deposit_balance;
    if (admin_fee !== undefined) contractUpdateData.adminFee = admin_fee;
    if (admin_fee_date !== undefined)
      contractUpdateData.adminFeeDate = new Date(admin_fee_date);
    if (admin_fee_status !== undefined)
      contractUpdateData.adminFeeStatus = admin_fee_status;
    if (admin_fee_balance !== undefined)
      contractUpdateData.adminFeeBalance = admin_fee_balance;
    if (total_amount !== undefined)
      contractUpdateData.totalAmount = total_amount;

    const updatedContract =
      Object.keys(contractUpdateData).length > 0
        ? await Repository.contractRepo.editContract(
            contract_id,
            contractUpdateData,
          )
        : existingContract;

    let updatedPayment = existingPayment;

    const paymentUpdates: any = {};
    if (req.body.invoice_date) {
      paymentUpdates.invoiceDate = new Date(req.body.invoice_date);
    }

    if (
      installment_dates &&
      Array.isArray(installment_dates) &&
      installment_dates.length > 0
    ) {
      const installments: IInstallment[] = existingPayment.installments.map(
        (inst) => ({ ...inst }),
      );

      for (const item of installment_dates) {
        const {
          index,
          date,
          status,
          balance,
        }: {
          index: number;
          date: string;
          status?: "0" | "1" | "2";
          balance?: number;
        } = item;
        if (index < 0 || index >= installments.length) {
          return res.status(400).json({
            success: false,
            message: `Installment at index ${index} not found`,
          });
        }

        installments[index] = {
          ...installments[index],
          paidDate: new Date(date),
          ...(status !== undefined && { status }),
          ...(balance !== undefined && { balance }),
        };
      }
      paymentUpdates.installments = installments;
    }

    if (Object.keys(paymentUpdates).length > 0) {
      updatedPayment = (await Repository.paymentRepo.updatePaymentByContract(
        contract_id,
        paymentUpdates,
      )) as IPayment;
    }

    res.status(200).json({
      success: true,
      message: "Updated successfully",
      data: {
        contract: updatedContract,
        payment: updatedPayment,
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

router.post("/delete", async (req: Request, res: Response) => {
  try {
    const { contract_id } = req.body;

    const existingContract = await Repository.contractRepo.getSingleContract({
      _id: new mongoose.Types.ObjectId(contract_id),
      isDeleted: 0,
    });

    if (!existingContract) {
      return res.status(400).json({
        success: false,
        message: "Contract not found",
      });
    }

    if (existingContract.units && Array.isArray(existingContract.units)) {
      for (const item of existingContract.units) {
        if (item.unit && item.unit._id) {
          await Repository.unitRepo.editUnit(item.unit._id.toString(), {
            status: "1",
          });
        }
      }
    }

    await Repository.paymentRepo.deletePaymentByContract(contract_id);

    await Repository.contractRepo.editContract(contract_id, { isDeleted: 1 });

    return res.status(200).json({
      success: true,
      message: "Contract deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

export default router;
