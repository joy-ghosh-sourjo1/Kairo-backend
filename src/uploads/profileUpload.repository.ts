import pool from "../config/db.js";

interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string | null;
  has_dashboard_access: boolean;
  is_active: boolean;
  created_at: Date;
  photo_url: string;
}

export async function updateUserPhoto(userId: string, photoUrl: string) {
  const { rows } = await pool.query<UserRow>(
    `UPDATE users SET photo_url = $1
     WHERE id = $2
     RETURNING id, name, email, photo_url`,
    [photoUrl, userId]
  );

  return rows[0] ?? null;
}
