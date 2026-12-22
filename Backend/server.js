import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDb } from "./src/utils/mongodbConnect.js";
import authRoutes from "./src/routes/authRoutes.js";
import cookieParser from "cookie-parser";
import userRoutes from "./src/routes/userRoutes.js";
import foodRoutes from "./src/routes/foodRoutes.js";
import bookingRoutes from "./src/routes/bookingRoutes.js";
import vendorRoutes from "./src/routes/vendorRoutes.js";
import serviceRoutes from "./src/routes/serviceRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import complaintRoutes from "./src/routes/complaintRoutes.js";
import aiRoutes from "./src/routes/aiRoutes.js";

dotenv.config();

const PORT = process.env.PORT || 5001;

const app = express();
app.use(cookieParser());
app.use(express.json());

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, or Postman)
      if (!origin) return callback(null, true);
      const isAllowed = allowedOrigins.some(
        (allowed) => origin.replace(/\/$/, "") === allowed.replace(/\/$/, "")
      );
      if (isAllowed) {
        callback(null, true);
      } else {
        callback(new Error(`CORS error: Origin ${origin} not allowed`));
      }
    },
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/vendor", vendorRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/service", serviceRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/ai", aiRoutes);

app.listen(PORT, () => {
  connectDb();
  console.log(`Server running at ${PORT}`);
});
