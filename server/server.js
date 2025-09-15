import express from 'express'
import 'dotenv/config'
import connectDB from './config/db.js';
import cookieParser from 'cookie-parser';

const app = express();
const port = process.env.PORT || 4000;
connectDB();

//Middleware
app.use(express.json());
app.use(cookieParser());

app.get('/',(req, res)=>{
    res.send("Api Working")
})
app.listen(port,()=>{
console.log(`Api is working on http://localhost:${port}`)
})


export default app;