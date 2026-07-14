import { query } from '../db.js';

export const getAllPasar = async () => {
  const result = await query('SELECT * FROM pasar ORDER BY nama_pasar');
  return result.rows;
};

export const getPasarById = async (id) => {
  const result = await query('SELECT * FROM pasar WHERE id_pasar = $1 LIMIT 1', [id]);
  return result.rows[0] || null;
};

export const createPasar = async ({ kodePasar, namaPasar, alamat, kota, timezone }) => {
  const result = await query(
    `INSERT INTO pasar (kode_pasar, nama_pasar, alamat, kota, timezone) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [kodePasar, namaPasar, alamat, kota, timezone || 'Asia/Makassar']
  );
  return result.rows[0];
};

export const updatePasar = async (id, { namaPasar, alamat, kota, timezone, status }) => {
  const result = await query(
    `UPDATE pasar SET nama_pasar = COALESCE($1, nama_pasar), alamat = COALESCE($2, alamat), kota = COALESCE($3, kota), timezone = COALESCE($4, timezone), status = COALESCE($5, status) WHERE id_pasar = $6 RETURNING *`,
    [namaPasar, alamat, kota, timezone, status, id]
  );
  return result.rows[0] || null;
};

export const deletePasar = async (id) => {
  const result = await query('DELETE FROM pasar WHERE id_pasar = $1 RETURNING *', [id]);
  return result.rows[0] || null;
};
