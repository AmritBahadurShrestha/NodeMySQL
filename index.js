const express = require('express');
const mysql = require('mysql');

//* Create Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: ''
})

//* Connect To MySQL
db.connect(error => {
    if (error) {
        throw error
    }
    console.log('MySQL Connected');
})

const app = express();

//* Create Database
app.get('/createdb', (req, res) => {
    let sql = 'CREATE DATABASE nodemysql';

    db.query(sql, error => {
        if (error) {
            throw error;
        }
        res.send('Database Created');
    });
});

//* Create Table
app.get('/createemployee', (req, res) => {
    let sql = 'CREATE TABLE employee(id int AUTO_INCREMENT, name VARCHAR(255), designation VARCHAR(255), PRIMARY KEY(id))'

    db.query(sql, error => {
        if (error) {
            throw error;
        }
        res.send('Table Created');
    });
});

//* Insert Employee
app.get('/employee', (req, res) => {
    let post = {name: 'Amrit Shrestha', designation: 'Chief Executive Officer'}
    let sql = 'INSERT INTO employee SET ?'
    let query = db.query(sql, post, error => {
        if (error) {
            throw error
        }
        res.send('Employee Added');
    });
});

//* Select Employee
app.get('/getemployee', (req, res) => {
    let sql = 'SELECT * FROM employee'
    let query = db.query(sql, (error, results) => {
        if (error) {
            throw error
        }
        console.log(results)
        res.send('Employee Details Fetched');
    });
});

//* Update Employee
app.get('/updateemployee/:id', (req, res) => {
    let newName = 'Updated Name'
    let sql = `UPDATE employee SET name = '${newName}' WHERE id = ${req.params.id}`
    let query = db.query(sql, error => {
        if (error) {
            throw error
        }
        res.send('Employee Updated');
    });
});

//* Delete Employee
app.get('/deleteemployee/:id', (req, res) => {
    let sql = `DELETE FROM employee WHERE id = ${req.params.id}`
    let query = db.query(sql, error => {
        if (error) {
            throw error
        }
        res.send('Employee Deleted');
    });
});

app.listen('6000', () => {
    console.log('Server Started on Port 6000')
});
