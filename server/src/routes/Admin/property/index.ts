import express from "express";
import publicRouter from "./modify";
import PrivateRouter from "./find";

const router = express.Router();

router.use("/", publicRouter);
router.use("/", PrivateRouter);

export default router;
