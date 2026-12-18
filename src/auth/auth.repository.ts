import pool from "../config/db.js";
import type { UserRepoTp } from "../types/auth.types.js";
export interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string | null;
  has_dashboard_access: boolean;
  is_active: boolean;
  created_at: Date;
  photo_url: string;
}
const normalize = (email: string) => email.toLowerCase().trim();

export async function createUser({
  name,
  email,
  password,
  photo_url,
}: UserRepoTp): Promise<UserRow | null> {
  const { rows } = await pool.query<UserRow>(
    `INSERT INTO users (name, email, password_hash, has_dashboard_access, photo_url)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING
    id,
    name,
    email,
    password_hash,
    has_dashboard_access,
    is_active,
    created_at,
    photo_url`,
    [name.trim(), normalize(email), password, true, photo_url],
  );
  return rows[0] ?? null;
}

export async function findUserByEmail(email: string): Promise<UserRow | null> {
  const { rows } = await pool.query<UserRow>(
    `SELECT id, name, email, password_hash, has_dashboard_access, is_active, created_at, photo_url
     FROM users
     WHERE email = $1`,
    [normalize(email)],
  );
  return rows[0] ?? null;
}
