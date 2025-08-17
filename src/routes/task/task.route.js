const express =require('express');
const route=express.Router();
const taskController=require('../../controllers/task/taskController');
const auth=require('../../middleware/auth')


route.use(auth);
route.post('/',taskController.createTask);
route.get("/:projectId",taskController.getTasksByProject);
route.put("/:id",taskController.updateTask);
route.delete("/:id",taskController.deleteTask);

module.exports=route;