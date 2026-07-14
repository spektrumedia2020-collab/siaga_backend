import { query } from '../db.js';

export const getAllTransaksi = async () => {
  const result = await query(`
    SELECT t.*, l.kode_lapak, p.nama_pasar, pt.nama_petugas
    FROM transaksi_retribusi t
    LEFT JOIN lapak l ON l.id_lapak = t.id_lapak
    LEFT JOIN pasar p ON p.id_pasar = l.id_pasar
    LEFT JOIN petugas pt ON pt.id_petugas = t.id_petugas
    ORDER BY t.tanggal_transaksi DESC
  `);
  return result.rows;
};

export const getTransaksiById = async (id) => {
  const result = await query('SELECT * FROM transaksi_retribusi WHERE id_transaksi = $1 LIMIT 1', [id]);
  return result.rows[0] || null;
};

export const createTransaksi = async ({ idLapak, idPetugas, idTarif, jumlahBayar, metodeBayar, sourceData, statusSync }) => {
  const result = await query(
    `INSERT INTO transaksi_retribusi (id_lapak, id_petugas, id_tarif, jumlah_bayar, metode_bayar, source_data, status_sync) VALUES ($1, $2, $3, $4, $5, COALESCE($6, 'ONLINE'), COALESCE($7, 'SYNC')) RETURNING *`,
    [idLapak, idPetugas, idTarif, jumlahBayar, metodeBayar, sourceData, statusSync]
  );
  return result.rows[0];
};

export const updateTransaksi = async (id, { jumlahBayar, metodeBayar, statusSync }) => {
  const result = await query(
    `UPDATE transaksi_retribusi SET jumlah_bayar = COALESCE($1, jumlah_bayar), metode_bayar = COALESCE($2, metode_bayar), status_sync = COALESCE($3, status_sync) WHERE id_transaksi = $4 RETURNING *`,
    [jumlahBayar, metodeBayar, statusSync, id]
  );
  return result.rows[0] || null;
};

export const deleteTransaksi = async (id) => {
  const result = await query('DELETE FROM transaksi_retribusi WHERE id_transaksi = $1 RETURNING *', [id]);
  return result.rows[0] || null;
};
