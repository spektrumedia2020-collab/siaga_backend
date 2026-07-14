import { query } from '../db.js';

export const getTodaySummary = async () => {
  const totalTransaksi = await query('SELECT COUNT(*) AS count FROM transaksi_retribusi');
  const totalSetoran = await query('SELECT COALESCE(SUM(jumlah), 0) AS total FROM setoran_petugas');
  const totalPasar = await query('SELECT COUNT(*) AS count FROM pasar');

  return {
    totalTransaksi: Number(totalTransaksi.rows[0].count),
    totalSetoran: Number(totalSetoran.rows[0].total),
    totalPasar: Number(totalPasar.rows[0].count)
  };
};

export const getPadReport = async () => {
  const result = await query(`
    SELECT p.kode_pasar, p.nama_pasar,
      COALESCE(SUM(t.jumlah_bayar), 0) AS total_pad,
      COUNT(t.id_transaksi) AS transaksi_count
    FROM pasar p
    LEFT JOIN lapak l ON l.id_pasar = p.id_pasar
    LEFT JOIN transaksi_retribusi t ON t.id_lapak = l.id_lapak
    GROUP BY p.id_pasar
    ORDER BY p.nama_pasar
  `);

  return result.rows;
};
