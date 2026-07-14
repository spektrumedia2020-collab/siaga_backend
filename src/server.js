import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import mobileRoutes from './routes/mobile.routes.js';
import syncRoutes from './routes/sync.routes.js';
import financialRoutes from './routes/financial.routes.js';
import reportingRoutes from './routes/reporting.routes.js';
import docsRoutes from './routes/docs.routes.js';
import pasarRoutes from './routes/pasar.routes.js';
import petugasRoutes from './routes/petugas.routes.js';
import lapakRoutes from './routes/lapak.routes.js';
import transaksiRoutes from './routes/transaksi.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'siaga-api' });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/mobile', mobileRoutes);
app.use('/api/v1/sync', syncRoutes);
app.use('/api/v1', financialRoutes);
app.use('/api/v1', reportingRoutes);
app.use('/api/v1', docsRoutes);
app.use('/api/v1/petugas', petugasRoutes);
app.use('/api/v1/pasar', pasarRoutes);
app.use('/api/v1/lapak', lapakRoutes);
app.use('/api/v1/transaksi', transaksiRoutes);

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`SIAGA API running on port ${PORT}`);
  });
}

export default app;
