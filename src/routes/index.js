const express=require('express');

const indexRouter=express.Router();

const userRouter=require('./user/user.route');
const projectRouter=require('./project/project.route');
const taskRouter=require('./task/task.route');
// const authentication=require('../middleware/auth');


// indexRouter.use(authentication); //authentication

indexRouter.use('/user',userRouter);
indexRouter.use('/project',projectRouter);
indexRouter.use('/task',taskRouter);

module.exports=indexRouter;







