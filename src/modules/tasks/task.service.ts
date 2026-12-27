import { ApiError } from "../../utils/api-error.js";
import {
  countMyMembers,
  createTask,
  getAllTasksByManager,
  getMyTasks,
  softDeleteTask,
  updateTask as updateTaskRepo,
} from "./task.repository.js";

interface CreateTaskType {
  title: string;
  description?: string;
  priority?: "high" | "medium" | "low";
  dueDate?: string;
  assigneeIds: string[];
}
function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(value);
}

export async function createTaskService(
  managerId: string,
  taskData: CreateTaskType,
) {
  const { title, description, priority, dueDate, assigneeIds } = taskData;

  // Title validation (redundant but defensive)
  if (!title?.trim()) {
    throw new ApiError({ statusCode: 400, message: "Title is required" });
  }

  // AssigneeIds validation
  if (!Array.isArray(assigneeIds) || assigneeIds.length === 0) {
    throw new ApiError({
      statusCode: 400,
      message: "Select at least one assignee",
    });
  }

  // Remove duplicates
  const uniqueIds = [...new Set(assigneeIds)];

  const othersIds = uniqueIds.filter((id) => id !== managerId);

  if (othersIds.length > 0) {
    const activeCount = await countMyMembers(managerId, othersIds);
    if (activeCount !== othersIds.length) {
      throw new ApiError({
        statusCode: 403,
        message: "You can only assign tasks to your active team members",
      });
    }
  }

  // Create task with assignments
  if (dueDate && !isValidDate(dueDate)) {
    throw new ApiError({ statusCode: 400, message: "Invalid due date" });
  }
  return createTask(
    {
      title: title.trim(),
      description: description?.trim() || null,
      assignerId: managerId,
      priority: priority || "medium",
      dueDate: dueDate?.trim() || null,
    },
    uniqueIds,
  );
}

export async function getAllTasksService(managerId: string) {
  if (!managerId) {
    throw new ApiError({ statusCode: 401, message: "Unauthorized" });
  }

  return getAllTasksByManager(managerId);
}

export async function getMyTasksService(userId: string) {
  if (!userId) {
    throw new ApiError({ statusCode: 401, message: "Unauthorized" });
  }

  return getMyTasks(userId);
}

interface UpdateTaskType {
  title?: string;
  description?: string;
  priority?: "high" | "medium" | "low";
  dueDate?: string;
}

export async function updateTaskService(
  taskId: string,
  userId: string,
  taskData: UpdateTaskType,
) {
  const { title, description, priority, dueDate } = taskData;

  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(taskId)) {
    throw new ApiError({ statusCode: 400, message: "Invalid task ID" });
  }

 
  if (title !== undefined && (!title?.trim() || title.length > 255)) {
    throw new ApiError({
      statusCode: 400,
      message: "Title must be between 1 and 255 characters",
    });
  }

  
  const validPriorities = ["high", "medium", "low"];
  if (priority !== undefined && !validPriorities.includes(priority)) {
    throw new ApiError({
      statusCode: 400,
      message: "Priority must be high, medium, or low",
    });
  }

 
  if (dueDate && !isValidDate(dueDate)) {
    throw new ApiError({ statusCode: 400, message: "Invalid due date" });
  }
  if ([title, description, priority, dueDate].every((v) => v === undefined)) {
    throw new ApiError({ statusCode: 400, message: "Nothing to update" });
  }

  const updatedTask = await updateTaskRepo(taskId, userId, {
    title: title?.trim(),
    description:
      description !== undefined ? description?.trim() || null : undefined,
    priority,
    dueDate: dueDate !== undefined ? dueDate?.trim() || null : undefined,
  });

  if (!updatedTask) {
    throw new ApiError({
      statusCode: 404,
      message: "Task not found or you don't have permission to edit it",
    });
  }

  return updatedTask;
}

export async function deleteTaskService(taskId: string, userId: string) {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(taskId)) {
    throw new ApiError({ statusCode: 400, message: "Invalid task ID" });
  }

  const deleted = await softDeleteTask(taskId, userId);
  if (!deleted) {
    throw new ApiError({
      statusCode: 404,
      message: "Task not found or you don't have permission to delete it",
    });
  }
}