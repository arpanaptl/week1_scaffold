import express from 'express';import cors from 'cors';
import healthRoutes from './routes/healthRoutes.js';import authRoutes from './routes/authRoutes.js';import testRoutes from './routes/testRoutes.js';
const app=express();app.use(cors());app.use(express.json());app.use('/api/health',healthRoutes);app.use('/api/v1/auth',authRoutes);app.use('/api/v1/test',testRoutes);
app.use((err,_req,res,_next)=>{console.error(err);res.status(500).json({message:'Internal server error'});});
export default app;
