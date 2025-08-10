// Add code below to get users info from your database
const dbConnection = require("../config/connection");

const getData =()=>{
    return dbConnection.query(`select * from users order by name ;`);
}

module.exports = {getData};