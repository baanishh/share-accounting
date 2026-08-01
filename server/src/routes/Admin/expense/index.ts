import express from "express";
import modifyRouter from "./modify";
import findRouter from "./find";

const router = express.Router();

router.use("/", modifyRouter);
router.use("/", findRouter);

export default router;
