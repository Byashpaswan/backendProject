const express=require('express');
const route=express.Router();

const userController=require('../../controllers/user/user.controller');
// const auth=require('../../middleware/auth')





route.get('/',userController.getUser);
route.post('/login',userController.login);
route.post('/register',userController.register);


module.exports=route;