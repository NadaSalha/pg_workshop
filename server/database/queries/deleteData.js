const dbConnection = require('../config/connection');

const  deleteUser  = async(id)=>{
  
    const reterviedata=dbConnection.query(`delete from users where id=$1`,[id]);
    reterviedata.then(result=> console.log(result));
    return reterviedata;
}

module.exports={deleteUser};