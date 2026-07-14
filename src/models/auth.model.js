import { query } from '../db.js';

export const findUserWithRole = async (username, password) => {
  const sql = `
    SELECT u.id_user, u.nama, u.username, u.status, 
      COALESCE(r.kode_role, CASE WHEN u.akses_global THEN 'SUPER_ADMIN' ELSE 'USER' END) AS kode_role
    FROM users u
    LEFT JOIN user_roles ur ON ur.id_user = u.id_user
    LEFT JOIN roles r ON r.id_role = ur.id_role
    WHERE u.username = $1
      AND u.password_hash = crypt($2, u.password_hash)
    LIMIT 1
  `;

  const result = await query(sql, [username, password]);
  return result.rows[0] || null;
};
