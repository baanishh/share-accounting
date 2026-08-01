import express from "express";
import { Model } from "../../../database/models";

const router = express.Router();

router.post("/stats", async (req, res) => {
  try {
    const { filter = "yearly" } = req.body;
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    let startDate;
    if (filter === "monthly") {
      startDate = new Date(currentYear, currentMonth, 1);
    } else {
      startDate = new Date(currentYear, 0, 1);
    }

    // Revenue
    const payments = await Model.Payment.find({
      createdAt: { $gte: startDate },
    });

    // Tenants
    const tenants = await Model.Tenant.find({
      createdAt: { $gte: startDate },
      isDeleted: 0,
    });

    // Contracts
    const contracts = await Model.Contract.find({
      createdAt: { $gte: startDate },
    });

    // Expenses
    const expenses = await Model.Expense.find({
      date: { $gte: startDate },
      isDeleted: 0,
    });

    const processMonthlyData = (
      data: any[],
      dateField: string,
      amountField?: string,
    ) => {
      const monthly = Array(12).fill(0);
      data.forEach((item) => {
        const date = new Date(item[dateField]);
        if (date.getFullYear() === currentYear) {
          const month = date.getMonth();
          monthly[month] += amountField ? Number(item[amountField]) || 0 : 1;
        }
      });
      // We only return the months up to current month or just all 12. Let's return all 12 or last 10.
      // Usually returning all 12 is good, but let's filter to last 10 to fit the chart nicely.
      // For simplicity, let's return all 12.
      return monthly.map((val) => ({ value: val }));
    };

    const revenueChart = processMonthlyData(
      payments,
      "createdAt",
      "grandTotal",
    );
    const totalRevenue = revenueChart.reduce(
      (acc, curr) => acc + curr.value,
      0,
    );

    const tenantsChart = processMonthlyData(tenants, "createdAt");
    const totalTenants = await Model.Tenant.countDocuments({ isDeleted: 0 });

    const contractsChart = processMonthlyData(contracts, "createdAt");
    const totalContracts = await Model.Contract.countDocuments();

    const expensesChart = processMonthlyData(expenses, "date", "amount");
    const totalExpenses = expensesChart.reduce(
      (acc, curr) => acc + curr.value,
      0,
    );

    return res.status(200).json({
      success: true,
      data: [
        {
          title: "Revenue",
          Value: totalRevenue.toString(),
          trend: "up",
          percentage: "12.5",
          chartData: revenueChart,
          color: "emerald",
        },
        {
          title: "Tenants",
          Value: totalTenants.toString(),
          trend: "up",
          percentage: "4.2",
          chartData: tenantsChart,
          color: "blue",
        },
        {
          title: "Contracts",
          Value: totalContracts.toString(),
          trend: "up",
          percentage: "8.1",
          chartData: contractsChart,
          color: "orange",
        },
        {
          title: "Expenses",
          Value: totalExpenses.toString(),
          trend: "down",
          percentage: "2.3",
          chartData: expensesChart,
          color: "red",
        },
      ],
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
