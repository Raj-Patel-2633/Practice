import express from 'express'
import dotenv from 'dotenv'
import cors from'cors'
import db from './utils/db.js'; 
// import cookieParser from 'cookie-parser';
//Many times we need to add .js file

// Import all routes
import userRoutes from './routes/user.routes.js';
import cookieParser from 'cookie-parser';

// console.log(userRoutes);

const app = express();

dotenv.config();

app.use(cors({
    origin: process.env.BASE_URL,
    credentials:true,
    methods:['GET','POST','DELETE','OPTIONS'],
    allowedHeaders:['Content-Type','Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

const port = process.env.PORT||3000;
// console.log(process.env);
// console.log(process.env.PORT);

app.get('/backend', (req, res) => {
  res.send('Learning Backend')
})
 
app.get('/frontend',(req,res)=>{
 res.send("Learning Frontend!");
})

// Connect to Database
db();


// User Routes
app.use("/api/v1/users",userRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});

