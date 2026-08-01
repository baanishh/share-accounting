import express, { Request, Response } from "express";
import Repository from "../../../database/repository";
import { createPropertySchema } from "../../../validation/property.validation";
import { validate } from "../../../middleware/validate.middleware";
import mongoose from "mongoose";

const router = express.Router();

router.post(
  "/create",
  validate(createPropertySchema),
  async (req: Request, res: Response) => {
    try {
      const {
        property_name,
        property_type,
        location,
        owner_name,
        total_units,
        external_units,
        description,
        images,
      } = req.body;

      const propertyObj = {
        propertyName: property_name.trim(),
        propertyType: property_type,
        location: location.trim(),
        ownerName:
          owner_name?.trim() ||
          "M/S. GRAND Falcon Real Estate Management- L.L.C - O.P.C",
        totalUnits: parseInt(total_units),
        externalUnits: parseInt(external_units || "0"),
        description: description?.trim(),
        images,
        isDeleted: 0,
      };

      const property =
        await Repository.propertyRepo.createProperty(propertyObj);

      await Repository.unitRepo.bulkCreateUnits(property._id, parseInt(total_units), 1, "1");
      if (parseInt(external_units || "0") > 0) {
        await Repository.unitRepo.bulkCreateUnits(property._id, parseInt(external_units), 1, "3");
      }

      res.status(200).json({
        success: true,
        message: "Property created successfully",
        _id: property._id,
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

router.post(
  "/update",
  validate(createPropertySchema),
  async (req: Request, res: Response) => {
    try {
      const {
        id,
        property_name,
        property_type,
        location,
        owner_name,
        total_units,
        external_units,
        description,
        images,
      } = req.body;

      const updates: Partial<Record<string, unknown>> = {};
      if (property_name) updates.propertyName = property_name.trim();
      if (property_type) updates.propertyType = property_type;
      if (location) updates.location = location.trim();
      if (owner_name) updates.ownerName = owner_name.trim();
      if (description) updates.description = description.trim();
      if (images) updates.images = images;

      const propertyId = new mongoose.Types.ObjectId(id);
      const existingUnits = await Repository.unitRepo.getUnitsByProperty(propertyId);
      const existingRegularUnits = existingUnits.filter((u) => u.status === "1" || u.status === "2");
      const existingExternalUnits = existingUnits.filter((u) => u.status === "3");

      if (total_units !== undefined) {
        const newTotalRegular = parseInt(total_units);
        updates.totalUnits = newTotalRegular;

        if (newTotalRegular !== existingRegularUnits.length) {
          const occupiedUnits = existingRegularUnits.filter((u) => u.status === "2");

          if (newTotalRegular < existingRegularUnits.length) {
            if (occupiedUnits.length > 0) {
              return res.status(400).json({
                success: false,
                message: `Cannot reduce units. ${occupiedUnits.length} unit(s) are currently occupied with active contracts.`,
              });
            }

            await mongoose.connection.collection("units").deleteMany({
              property: propertyId,
              status: { $in: ["1", "2"] }
            });
            await Repository.unitRepo.bulkCreateUnits(propertyId, newTotalRegular, 1, "1");
          } else if (newTotalRegular > existingRegularUnits.length) {
            const unitsToAdd = newTotalRegular - existingRegularUnits.length;
            await Repository.unitRepo.bulkCreateUnits(
              propertyId,
              unitsToAdd,
              existingRegularUnits.length + 1,
              "1"
            );
          }
        }
      }

      if (external_units !== undefined) {
        const newExternalCount = parseInt(external_units || "0");
        updates.externalUnits = newExternalCount;

        if (newExternalCount !== existingExternalUnits.length) {
          if (newExternalCount < existingExternalUnits.length) {
            await mongoose.connection.collection("units").deleteMany({
              property: propertyId,
              status: "3"
            });
            if (newExternalCount > 0) {
              await Repository.unitRepo.bulkCreateUnits(propertyId, newExternalCount, 1, "3");
            }
          } else if (newExternalCount > existingExternalUnits.length) {
            const unitsToAdd = newExternalCount - existingExternalUnits.length;
            await Repository.unitRepo.bulkCreateUnits(
              propertyId,
              unitsToAdd,
              existingExternalUnits.length + 1,
              "3"
            );
          }
        }
      }

      const property = await Repository.propertyRepo.editProperty(id, updates);

      if (property) {
        res.status(200).json({
          success: true,
          message: "Property updated successfully",
        });
      } else {
        res.status(400).json({
          success: false,
          message: "Property not found",
        });
      }
    } catch (error) {
      res.status(400).json({
        success: false,
        message: "Server error",
        error: (error as Error).message,
      });
    }
  },
);

router.post("/delete", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const property = await Repository.propertyRepo.editProperty(id, {
      isDeleted: 1,
    });
    if (property) {
      await Repository.unitRepo.softDeleteUnitsByProperty(id);
      res.status(200).json({
        success: true,
        message: "Property deleted successfully",
      });
    } else {
      res.status(404).json({
        success: false,
        message: "Property not found",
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

router.post("/delete/unit", async (req: Request, res: Response) => {
  try {
    const { unit_id } = req.body;

    if (!unit_id) {
      return res.status(400).json({
        success: false,
        message: "Unit ID is required",
      });
    }
    const unit = await Repository.unitRepo.getSingleUnit(
      { _id: unit_id, isDeleted: { $ne: 1 } },
      "_id status property",
    );

    if (!unit) {
      return res.status(400).json({
        success: false,
        message: "Unit not found",
      });
    }

    if (unit.status === "2") {
      return res.status(400).json({
        success: false,
        message:
          "Cannot delete unit. Unit is currently occupied with an active contract.",
      });
    }

    await Repository.unitRepo.editUnit(unit_id, { isDeleted: 1 });

    if (unit.status === "3") {
      await Repository.propertyRepo.editProperty(unit.property.toString(), {
        $inc: { externalUnits: -1 },
      });
    } else {
      await Repository.propertyRepo.editProperty(unit.property.toString(), {
        $inc: { totalUnits: -1 },
      });
    }

    res.status(200).json({
      success: true,
      message: "Unit deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

router.post("/update/unit/occupancy", async (req: Request, res: Response) => {
  try {
    const { unit_id, capacity } = req.body;

    if (capacity === undefined || capacity < 0) {
      return res.status(400).json({
        success: false,
        message: "Valid occupied count is required",
      });
    }

    const unit = await Repository.unitRepo.getSingleUnit(
      { _id: unit_id, isDeleted: { $ne: 1 } },
      "_id",
    );

    if (!unit) {
      return res.status(400).json({
        success: false,
        message: "Unit not found",
      });
    }

    await Repository.unitRepo.editUnit(unit_id, { capacity: capacity });

    res.status(200).json({
      success: true,
      message: "Unit occupancy updated successfully",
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
