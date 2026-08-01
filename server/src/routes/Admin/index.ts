import express from "express";
import Tenant from "./tenants";
import Property from "./property";
import Contract from "./contract";
import Payment from "./payment";
import Expense from "./expense";
import Auth from "./auth";
import Users from "./users";
import Dashboard from "./dashboard";
import { authenticate } from "../../middleware/auth.middleware";

const router = express.Router();

router.use("/auth/", Auth);
router.use("/users/", Users);
router.use(authenticate);
router.use("/tenants/", Tenant);
router.use("/properties/", Property);
router.use("/contract/", Contract);
router.use("/payment/", Payment);
router.use("/expense/", Expense);
router.use("/dashboard/", Dashboard);

export default router;
