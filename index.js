const express = require('express')
const mysql = require('mysql2')
const app = express();

const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Kiran@123',
    database:'testdb'
})

connection.connect((err)=>{
    if(err){
        console.log('Error')
        return
    }
    console.log('connection has been created');

    const creationonQuery = `create table Student(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(25),
    email VARCHAR(20))`

    connection.query(creationonQuery,(err,res)=>{
        if(err){
            console.log(err);
            connection.end();
            return;
        }
        console.log('Table created')
    })
})

app.get('/', (req, res) => {
    res.send('Hi how are you')
})

app.listen(3000,()=>{
   console.log('server is runing')
})