const express =require('express');
const route=express.Router();
const projectController=require('../../controllers/project/projectController');
const auth=require('../../middleware/auth');

route.use(auth);

route.post('/create',projectController.createProject);
route.get('/',projectController.getProject);
route.get('/:id',projectController.getProectById);
route.put('/:id',projectController.updateProject);
route.delete('/:id',projectController.deleteProject);
route.get('/:id/tasks',projectController.getTasksByProjectId);
route.post('/:id/tasks',projectController.createTaskForProject);



module.exports=route;