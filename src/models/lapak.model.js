import { query } from '../db.js';

export const getAllLapak = async () => {
  const result = await query('SELECT * FROM lapak ORDER BY kode_lapak');
  return result.rows;
};

export const getLapakById = async (id) => {
  const result = await query('SELECT * FROM lapak WHERE id_lapak = $1 LIMIT 1', [id]);
  return result.rows[0] || null;
};

export const createLapak = async ({ idPasar, idSektor, idPemilik, kodeLapak, nomorLapak, qrCode, status }) => {
  const result = await query(
    `INSERT INTO lapak (id_pasar, id_sektor, id_pemilik, kode_lapak, nomor_lapak, qr_code, status) VALUES ($1, $2, $3, $4, $5, $6, COALESCE($7, 'AKTIF')) RETURNING *`,
    [idPasar, idSektor, idPemilik, kodeLapak, nomorLapak, qrCode, status]
  );
  return result.rows[0];
};

export const updateLapak = async (id, { idPasar, idSektor, idPemilik, kodeLapak, nomorLapak, qrCode, status }) => {
  const result = await query(
    `UPDATE lapak SET id_pasar = COALESCE($1, id_pasar), id_sektor = COALESCE($2, id_sektor), id_pemilik = COALESCE($3, id_pemilik), kode_lapak = COALESCE($4, kode_lapak), nomor_lapak = COALESCE($5, nomor_lapak), qr_code = COALESCE($6, qr_code), status = COALESCE($7, status) WHERE id_lapak = $8 RETURNING *`,
    [idPasar, idSektor, idPemilik, kodeLapak, nomorLapak, qrCode, status, id]
  );
  return result.rows[0] || null;
};

export const deleteLapak = async (id) => {
  const result = await query('DELETE FROM lapak WHERE id_lapak = $1 RETURNING *', [id]);
  return result.rows[0] || null;
};
