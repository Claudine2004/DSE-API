// creating database connection
// const mysql2 = require('mysql2');


import mysql2 from 'mysql2';
export const db = mysql2.createPool({
    host: process.env.DB_HOST || 'localhost', 
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME

});