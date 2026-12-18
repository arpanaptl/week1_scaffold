import { Router } from 'express';
import { authJwtGuard } from '../middleware/authJwtGuard.js';
const router=Router();router.get('/protected',authJwtGuard,(req,res)=>res.json({status:'ok',user:req.user}));export default router;
