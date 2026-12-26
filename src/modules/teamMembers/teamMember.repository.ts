import pool from "../../config/db.js";
import { ApiError } from "../../utils/api-error.js";

interface TeamMemberType {
  name: string;
  email: string;
  phone_number: string;
  dept: string;
  designation: string;
  is_active: boolean;
  photo_url: string;
}
interface EditTeamMemberType {
  name?: string;
  email?: string;
  phone_number?: string;
  dept?: string;
  designation?: string;
  is_active?: boolean;
  photo_url?: string;
}

export async function checkPermisions(manager_id: string) {
  const { rows } = await pool.query(
    `select has_dashboard_access from users where id = $1`,
    [manager_id],
  );
  return rows[0] ?? null;
}

export async function GetCurrentUser(user_id: string) {
  const { rows } = await pool.query(
    `select * from users where id = $1`,
    [user_id],
  );
  return rows[0] ?? null;
}

export async function isAlreadyExists(email: string) {
  const { rows } = await pool.query(
    `select id, name, email, phone_number, dept, designation, is_active, photo_url
     from users where lower(email) = $1`,
    [email],
  );
  return rows[0] ?? null;
}

export async function getManagers(user_id: string) {
  const { rows } = await pool.query(
    `select manager_id, is_primary from user_managers where user_id = $1`,
    [user_id],
  );
  return rows;
}

export async function createUserWithPreviousData(
  user_id: string,
  manager_id: string,
  is_primary: boolean,
) {
  await pool.query(`update users set is_active = true where id = $1`, [user_id]);
  await pool.query(
    `insert into user_managers (user_id, manager_id, is_primary)
     values ($1, $2, $3)`,
    [user_id, manager_id, is_primary],
  );
}

export async function createUser(NewTeamData: TeamMemberType) {
  const { name, email, phone_number, dept, designation, is_active, photo_url } = NewTeamData;
  const { rows } = await pool.query(
    `insert into users (name, email, phone_number, dept, designation, is_active, photo_url)
     values ($1, $2, $3, $4, $5, $6, $7)
     returning id, name, email, phone_number, dept, designation, is_active, photo_url`,
    [name, email, phone_number, dept, designation, is_active, photo_url],
  );
  return rows[0];
}

export async function addUserManager(user_id: string, manager_id: string) {
  const { rows } = await pool.query(
    `insert into user_managers (user_id, manager_id, is_primary)
     values ($1, $2, $3)
     returning manager_id`,
    [user_id, manager_id, true],
  );
  return rows[0] ?? null;
}

export async function updateTeamMember(
  manager_id: string,
  member_id: string,
  updates: EditTeamMemberType,
) {

  const allowed = [
    "name",
    "email",
    "phone_number",
    "dept",
    "designation",
    "is_active",
    "photo_url",
  ] as const;

  const fields = allowed.filter((key) => updates[key] !== undefined);

  if (fields.length === 0) {
    throw new ApiError({ statusCode: 400, message: "Nothing to update" });
  }

  const setClause = fields.map((key, i) => `${key} = $${i + 1}`).join(", ");
  const values = fields.map((key) => updates[key]);

  const { rows } = await pool.query(
    `UPDATE users SET ${setClause}
     WHERE id = $${values.length + 1}
       AND EXISTS (
         SELECT 1 FROM user_managers um
         WHERE um.user_id = users.id
           AND um.manager_id = $${values.length + 2}
       )
     RETURNING id, name, email, phone_number, dept, designation, is_active, photo_url`,
    [...values, member_id, manager_id],
  );

  return rows[0] ?? null;
}
export async function getTeamMembersByManager(manager_id: string) {
  const { rows } = await pool.query(
    `SELECT u.id, u.name, u.email, u.phone_number, u.dept, u.designation,
            u.is_active, u.photo_url, um.is_primary
     FROM users u
     INNER JOIN user_managers um ON um.user_id = u.id
     WHERE um.manager_id = $1
     ORDER BY u.name ASC`,
    [manager_id],
  );
  return rows;
}
