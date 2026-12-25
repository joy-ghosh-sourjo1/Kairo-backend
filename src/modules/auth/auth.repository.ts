import pool from "../../config/db.js";
import type { UserRepoTp } from "../../types/auth.types.js";

export interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string | null;
  has_dashboard_access: boolean;
  is_active: boolean;
  created_at: Date;
  photo_url: string;
  dept?: string | null
  phone_number?: string | null
}
const normalize = (email: string) => email.toLowerCase().trim();

export async function createUser({
  name,
  email,
  password,
  photo_url,
  dept,
  phone_number
}: UserRepoTp): Promise<UserRow | null> {
  console.log(name, email, password, photo_url, dept, phone_number);
  const { rows } = await pool.query<UserRow>(
    `INSERT INTO users (name, email, password_hash, has_dashboard_access, photo_url, dept, phone_number)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING
    id,
    name,
    email,
    password_hash,
    has_dashboard_access,
    is_active,
    created_at,
    photo_url,
    dept,
    phone_number
    `,
    [name.trim(), normalize(email), password, true, photo_url, dept, phone_number ],
  );
  return rows[0] ?? null;
}

export async function findUserByEmail(email: string): Promise<UserRow | null> {
  const { rows } = await pool.query<UserRow>(
    `SELECT id, name, email, password_hash, has_dashboard_access, is_active, created_at, photo_url,
    dept,
    phone_number
     FROM users
     WHERE email = $1`,
    [normalize(email)],
  );
  return rows[0] ?? null;
}

export async function findUserById(id: string): Promise<UserRow | null> {
  const { rows } = await pool.query<UserRow>(
    `SELECT id, name, email, password_hash, has_dashboard_access, is_active, created_at, photo_url,
    dept,
    phone_number
     FROM users
     WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
}
