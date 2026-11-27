const express = require('express');

const app = express();
require('dotenv').config();
require('./db/connection');
const cors = require('cors');
const userRoute = require('./routes/userRoutes');
const blogroute = require('./routes/blogRoutes');
const PORT = process.env.PORT;



app.use(cors());

// app.use('/api',userRoute)
app.use('/blog',blogroute);
app.use('/user',userRoute);
app.listen(PORT,()=>{
    console.log(`${PORT} is up and running`);
})