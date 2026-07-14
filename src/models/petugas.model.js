import { query } from '../db.js';

export const getAllPetugas = async () => {
  const result = await query('SELECT * FROM petugas ORDER BY nama_petugas');
  return result.rows;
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
