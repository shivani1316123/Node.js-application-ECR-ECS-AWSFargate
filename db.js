const db = require("./db");

const mysql = require("mysql2");

const connection = mysql.createConnection({

host: "database-1.c14aoii04tv7.ap-south-1.rds.amazonaws.com",

user: "admin",

password: "YourPassword",

database: "employee_db"

});

connection.connect((err)=>{

if(err){

console.error("Database Connection Error:", err);

}

else{

console.log("Connected to Amazon RDS");

}

});

module.exports = connection;
