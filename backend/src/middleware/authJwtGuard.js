import jwt from 'jsonwebtoken';
export function authJwtGuard(req,res,next){
  const header=req.headers.authorization;
  if(!header?.startsWith('Bearer ')) return res.status(401).json({message:'Unauthorized: bearer token required'});
  try { const payload=jwt.verify(header.slice(7),process.env.JWT_SECRET); req.user={user_id:payload.user_id,role:payload.role}; return next(); }
  catch { return res.status(401).json({message:'Unauthorized: invalid or expired token'}); }
}
