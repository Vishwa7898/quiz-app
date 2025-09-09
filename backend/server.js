import express from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import quizRoutes from "./routes/quiz.routes.js";
import attemptRoutes from "./routes/attempt.routes.js";
import practiceRoutes from "./routes/practice.routes.js";

dotenv.config();
const app = express();

// ✅ Fix: Allow frontend http://localhost:5173
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(morgan("dev"));

await connectDB(process.env.MONGO_URI);

app.use("/api/auth", authRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/attempts", attemptRoutes);
app.use("/api/practice", practiceRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () =>
  console.log(`🚀 Server listening on http://localhost:${port}`)
);