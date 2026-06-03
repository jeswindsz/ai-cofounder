import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes";
import startupRoutes from "./routes/startup.routes";
import ideaRoutes from "./routes/idea.routes";
import reportRoutes from "./routes/report.routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/startup", startupRoutes);
app.use("/auth", authRoutes);
app.use("/api/ideas", ideaRoutes);
app.use("/api/report", reportRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
