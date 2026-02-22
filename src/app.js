import express from 'express';
import cors from 'cors';
import groupRoutes from './routes/groups.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/groups', groupRoutes);

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

export default app;