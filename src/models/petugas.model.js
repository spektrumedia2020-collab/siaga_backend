import { query } from '../db.js';

export const getAllPetugas = async ({ search, page = 1, limit = 20 } = {}) => {
  const where = [];
  const params = [];
  let idx = 1;

  if (search) {
    where.push(`(LOWER(kode_petugas) LIKE LOWER('%' || $${idx} || '%') OR LOWER(nama_petugas) LIKE LOWER('%' || $${idx} || '%'))`);
    params.push(search);
    idx++;
  }

  const whereClause = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';

  const offset = (Number(page) - 1) * Number(limit);

  const dataSql = `SELECT * FROM petugas ${whereClause} ORDER BY nama_petugas LIMIT $${idx} OFFSET $${idx + 1}`;
  params.push(limit, offset);

  const countSql = `SELECT COUNT(*) AS total FROM petugas ${whereClause}`;

  const [dataRes, countRes] = await Promise.all([query(dataSql, params), query(countSql, params.slice(0, params.length - 2))]);

  return {
    rows: dataRes.rows,
    meta: { total: Number(countRes.rows[0].total), page: Number(page), limit: Number(limit) }
  };
};

export const getPetugasById = async (id) => {
  const result = await query('SELECT * FROM petugas WHERE id_petugas = $1 LIMIT 1', [id]);
  return result.rows[0] || null;
};

export const createPetugas = async ({ idUser, kodePetugas, namaPetugas }) => {
  const result = await query(
    `INSERT INTO petugas (id_user, kode_petugas, nama_petugas) VALUES ($1, $2, $3) RETURNING *`,
    [idUser, kodePetugas, namaPetugas]
  );
  return result.rows[0];
};

export const updatePetugas = async (id, { idUser, kodePetugas, namaPetugas }) => {
  const result = await query(
    `UPDATE petugas SET id_user = COALESCE($1, id_user), kode_petugas = COALESCE($2, kode_petugas), nama_petugas = COALESCE($3, nama_petugas) WHERE id_petugas = $4 RETURNING *`,
    [idUser, kodePetugas, namaPetugas, id]
  );
  return result.rows[0] || null;
};

export const deletePetugas = async (id) => {
  const result = await query('DELETE FROM petugas WHERE id_petugas = $1 RETURNING *', [id]);
  return result.rows[0] || null;
};
