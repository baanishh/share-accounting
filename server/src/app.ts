import express from "express";
import cors from "cors";
import adminRouter from "./routes/Admin/index";

const app = express();

const allowedOrigins = [
  "http://localhost:5050",
  "accounting-gamma-six.vercel.app",
  "https://accounting-rouge-ten.vercel.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

app.use(express.json());

app.use("/admin", adminRouter);
export default app;
