import app from "./app";
import { connectDB } from "./config/db.config.js";
import { ENV } from "./config/env.config.js";
import { seedDefaultAdmin } from "./utlis/seedAdmin.js";

const PORT = ENV.PORT || 4040;

const startServer = async () => {
  await connectDB();
  await seedDefaultAdmin();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
