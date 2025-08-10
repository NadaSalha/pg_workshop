// Add code below to insert user info to your database

const dbConnection = require('../config/connection');

const AddUser = (name , location)=>{

    return dbConnection.query(`insert into users(name,location) Values($1 ,$2 ) `,[name,location]);
}

module.exports = AddUser;