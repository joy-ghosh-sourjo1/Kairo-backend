import { Router } from "express";
import { requireAuth } from "../../middlewares/require-auth.js";
import { validateCreateTaskForm } from "../../middlewares/user.form.middlewares.js";
import {
  createTaskController,
  deleteTaskController,
  getAllTasksController,
  getMyTasksController,
  updateTaskController,
} from "./task.controller.js";

const router = Router();

router.get("/team-tasks", requireAuth, getAllTasksController);
router.get("/my-tasks", requireAuth, getMyTasksController);

router.post("/create", requireAuth, validateCreateTaskForm, createTaskController);
router.patch("/:taskId", requireAuth, updateTaskController);
router.delete("/:taskId", requireAuth, deleteTaskController);

export default router;
