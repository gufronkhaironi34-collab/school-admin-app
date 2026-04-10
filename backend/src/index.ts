import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

// Routes (to be imported)
// import authRoutes from './routes/auth';
// import userRoutes from './routes/users';
// import classRoutes from './routes/classes';
// import attendanceRoutes from './routes/attendance';
// import gradeRoutes from './routes/grades';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'School Admin API is running' });
});

// Routes (uncomment after implementation)
// app.use('/auth', authRoutes);
// app.use('/users', userRoutes);
// app.use('/classes', classRoutes);
// app.use('/attendance', attendanceRoutes);
// app.use('/grades', gradeRoutes);

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📊 API Health: http://localhost:${PORT}/health`);
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
