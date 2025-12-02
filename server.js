// creating express server

const express = require('express');
const dotenv = require('dotenv');
const app = express();
// even file config

const {db} = require('./config/db.js');

dotenv.config();

// getting database connection

db.getConnection((err)=>{
    if(err){
        console.log("Database connection failed", err);
    } else{
        console.log("Database connected successfully");
    }
});
// routes
app.get('/', (req, res) => {
    res.send("Welcome to DSE Backend API")
})


// app listening port

const PORT= process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
});