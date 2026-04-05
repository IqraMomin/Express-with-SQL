const express = require('express');
const port = 3000;
const app = express();
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Cutesel79*",
    database:"testDB"
});

connection.connect((err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("Connection has been created");
})

const myQuery = `create table Students1(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20),
    email VARCHAR(20)
)`
connection.execute(myQuery,(err)=>{
    if(err){
        console.log(err);
        connection.end();
        return;
    }
    console.log("Table created");
})

app.get("/",(req,res)=>{
    res.send("Hello World");
})

app.listen(port,(err)=>{
    console.log("Server is Up and Running");
})