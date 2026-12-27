import "dotenv/config";
import express from "express";
import { sessionMiddleware } from "./config/session.js";
import { notFound } from "./middlewares/not-found.js";
import { errorHandler } from "./middlewares/error-handler.js";
import { corsMiddleware } from "./config/cors.js";
import authRouter from "./modules/auth/users.route.js";
import teamMemberRouter from "./modules/teamMembers/teamMember.route.js";
import taskRouter from "./modules/tasks/task.route.js";
import fileUploads from "./uploads/upload.route.js";

const app = express();
app.use(corsMiddleware);
app.use(express.json());
app.set("trust proxy", 1);
app.use(sessionMiddleware);
// all routes will be written here

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/dashboard/", teamMemberRouter);
app.use("/api/v1/dashboard/tasks", taskRouter);
app.use("/api/v1/uploads", fileUploads);

//
app.use(notFound);
app.use(errorHandler);
export default app;
