const express = require("express");
const users = require("./static");

const router = express.Router();
const getData=require('../database/queries/getData');
const AddUser = require("../database/queries/postData");
const { deleteUser } = require("../database/queries/deleteData");
router.get("/users", (req, res) => {
  getData.getData().then(result=>{
    res.json(result.rows);
  }).catch(err=> console.log(err));
 
});


router.post("/create-user",(req,res)=>{

  const {name , location} = req.body;
  AddUser(name,location).then(result=>  res.status(201).json({ message: 'User added successfully' }) ).catch(err=>res.status(404).json({message:err}));
})


router.delete("/delete/:id",(req,res)=>{
  const {id} = req.params;
    deleteUser(id).then(result=>  {
       if (result.rowCount == 0) {
        return res.status(404).json({ message: "User not found" });
      }
      res.status(200).json({ message: "Done, the user is deleted" });
    
    }).catch(err=>res.status(404).json({message:err.message}));
  
})
module.exports = router;