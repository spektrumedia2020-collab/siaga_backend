import { query } from '../db.js';

export const findUserByUsername = async (username) => {
  const sql = 'SELECT id_user, nama, username, password_hash, status FROM users WHERE username = $1 LIMIT 1';
  const result = await query(sql, [username]);
  return result.rows[0] || null;
};

export const createUser = async ({ nama, username, passwordHash, email, noHp, aksesGlobal }) => {
  const sql = `INSERT INTO users (nama, username, password_hash, email, no_hp, akses_global) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id_user, nama, username, email, no_hp, akses_global`;
  const result = await query(sql, [nama, username, passwordHash, email, noHp, aksesGlobal]);
  return result.rows[0];
};
