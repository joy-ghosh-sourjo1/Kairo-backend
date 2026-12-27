import type { NextFunction, Request, Response } from "express";
import { ApiError } from "../../utils/api-error.js";
import { ApiResponseBuilder } from "../../utils/api-response.js";
import {
  createTaskService,
  deleteTaskService,
  getAllTasksService,
  getMyTasksService,
  updateTaskService,
} from "./task.service.js";

export async function createTaskController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const managerId = req.session.userId;

    if (!managerId) {
      throw new ApiError({ statusCode: 401, message: "Unauthorized" });
    }

    const task = await createTaskService(managerId, req.body);

    const response = ApiResponseBuilder.success(
      task,
      "Task created successfully",
      201,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
    return next(err);
  }
}

export async function getAllTasksController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const managerId = req.session.userId;

    if (!managerId) {
      throw new ApiError({ statusCode: 401, message: "Unauthorized" });
    }

    const tasks = await getAllTasksService(managerId);

    const response = ApiResponseBuilder.success(
      tasks,
      "Tasks fetched successfully",
      200,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
    return next(err);
  }
}

export async function getMyTasksController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const userId = req.session.userId;

    if (!userId) {
      throw new ApiError({ statusCode: 401, message: "Unauthorized" });
    }

    const tasks = await getMyTasksService(userId);

    const response = ApiResponseBuilder.success(
      tasks,
      "My tasks fetched successfully",
      200,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
    return next(err);
  }
}

export async function updateTaskController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const userId = req.session.userId;
    const taskId = req.params.taskId as string;
    if (!userId) {
      throw new ApiError({ statusCode: 401, message: "Unauthorized" });
    }
    const updatedTask = await updateTaskService(taskId, userId, req.body);

    const response = ApiResponseBuilder.success(
      updatedTask,
      "Task updated successfully",
      200,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
    return next(err);
  }
}

export async function deleteTaskController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const userId = req.session.userId;
    if (!userId) {
      throw new ApiError({ statusCode: 401, message: "Unauthorized" });
    }

    await deleteTaskService(req.params.taskId as string, userId);

    const response = ApiResponseBuilder.success(
      null,
      "Task deleted successfully",
      200,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
    return next(err);
  }
}