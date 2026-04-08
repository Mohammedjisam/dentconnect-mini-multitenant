import express from "express";
import cors from "cors";
import organizationRoutes from "./modules/platform/organization.routes";
import authRoutes from "./modules/auth/auth.routes";
import patientRoutes from "./modules/patient/patient.routes";
import userRoutes from "./modules/user/user.routes";
import superAdminRoutes from "./modules/platform/superAdmin.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  return res.json({
    success: true,
    message: "DentConnect Mini API running",
  });
});

app.use("/platform/super-admin", superAdminRoutes);
app.use("/platform/organizations", organizationRoutes);
app.use("/auth", authRoutes);
app.use("/patients", patientRoutes);
app.use("/users", userRoutes);

export default app;