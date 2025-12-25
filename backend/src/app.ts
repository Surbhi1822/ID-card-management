import express from "express";
import cors from "cors";
import idCardRequestRoutes from "./routes/idCardRequest.routes.js";
import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/id-card-requests", idCardRequestRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin",adminRoutes);

app.get("/health", (_req, res) => {
    res.status(200).json({status: "OK"});
});

export default app;