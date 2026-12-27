import pool from "../../config/db.js";

interface TaskData {
  title: string;
  description: string | null;
  assignerId: string;
  priority: "high" | "medium" | "low";
  dueDate: string | null;
}

export interface UpdateTaskData {
  title?: string | undefined;
  description?: string | null | undefined;
  priority?: "high" | "medium" | "low" | undefined;
  dueDate?: string | null | undefined;
}


export async function createTask(data: TaskData, assigneeIds: string[]) {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const tasks = [];

    for (const assigneeId of assigneeIds) {
      // ১. এই জনের জন্য আলাদা task
      const { rows: [task] } = await client.query(
        `INSERT INTO tasks (title, description, assigner_id, priority, due_date)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [
          data.title,
          data.description ?? null,
          data.assignerId,
          data.priority ?? 'medium',
          data.dueDate || null,
        ]
      );

      await client.query(
        `INSERT INTO task_assignments (task_id, assignee_id)
         VALUES ($1, $2)`,
        [task.id, assigneeId]
      );

      tasks.push(task);
    }

    await client.query('COMMIT');
    return tasks;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

export async function countMyMembers(managerId: string, ids: string[]) {
  const result = await pool.query(
    `SELECT COUNT(*)::int AS total
     FROM user_managers um
     JOIN users u ON u.id = um.user_id
     WHERE um.manager_id = $1
       AND um.user_id = ANY($2::uuid[])
       AND u.is_active`,
    [managerId, ids],
  );
  return result.rows[0].total;
}


export async function getAllTasksByManager(userId: string) {
  const { rows } = await pool.query(
    `SELECT ta.id AS assignment_id, t.id AS task_id,
            t.title, t.description, t.priority, t.due_date, t.created_at,
            u.id AS assignee_id, u.name AS assignee_name, ta.status
     FROM task_assignments ta
     JOIN tasks t ON t.id = ta.task_id
     JOIN users u ON u.id = ta.assignee_id
     WHERE t.assigner_id = $1
       AND ta.assignee_id <> $1
       AND t.deleted_at IS NULL
     ORDER BY t.created_at DESC, u.name`,
    [userId],
  );
  return rows;
}

export async function getMyTasks(userId: string) {
  const { rows } = await pool.query(
    `SELECT ta.id AS assignment_id, t.id AS task_id,
            t.title, t.description, t.priority, t.due_date, t.created_at,
            u.id AS assigner_id, u.name AS assigner_name, ta.status
     FROM task_assignments ta
     JOIN tasks t ON t.id = ta.task_id
     JOIN users u ON u.id = t.assigner_id
     WHERE ta.assignee_id = $1 AND t.deleted_at IS NULL
     ORDER BY t.created_at DESC`,
    [userId]
  );
  return rows;
}

export async function updateTask(taskId: string, userId: string, data: UpdateTaskData) {
  const { rows } = await pool.query(
    `UPDATE tasks
     SET title = $1, description = $2, priority = $3, due_date = $4
     WHERE id = $5 AND assigner_id = $6 AND deleted_at IS NULL
     RETURNING *`,
    [data.title, data.description, data.priority, data.dueDate, taskId, userId]
  );
  return rows[0];
}

export async function softDeleteTask(taskId: string, userId: string) {
  const { rowCount } = await pool.query(
    `UPDATE tasks
     SET deleted_at = now()
     WHERE id = $1 AND assigner_id = $2 AND deleted_at IS NULL`,
    [taskId, userId],
  );
  return (rowCount ?? 0) > 0;
}