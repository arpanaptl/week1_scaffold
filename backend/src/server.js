import 'dotenv/config';import app from './app.js';import {connectDB} from './config/db.js';
const port=process.env.PORT||5000;
try{if(process.env.MONGO_URI)await connectDB();else console.warn('MONGO_URI not set: starting without database connection (health route only).');app.listen(port,()=>console.log(`API listening on http://localhost:${port}`));}catch(error){console.error('Startup failed:',error.message);process.exit(1);}
