const mongoose=require('mongoose');
const mongooseObjectId=mongoose.Types.ObjectId;

const projectModel=require('../../db/project/project');
const taskModel=require('../../db/task/task')
const Response=require('../../helper/Response');
const { payloadType } = require('../../constants/config');


exports.createTask=async(req,res)=>{

    try {
            if(!Object.keys(req.body).length){
                return res.status(404).json({meaage:"pls provide task Data"})
            }
             const { projectId, title, description, dueDate } = req.body;

            if (!projectId || !title) {
                return res.status(400).json({ message: "projectId and title are required" });
            }

         // Ensure project belongs to this user
        const project = await projectModel.findOne({ _id: projectId, user: req.userId });
        if (!project) return res.status(404).json({ message: "Project not found or unauthorized" });

        const task = await taskModel.create({
            title,
            description,
            dueDate,
            project: projectId
        });
        
        res.status(201).json(task);

    } catch (error) {

        res.status(500).json({ message: "Could not create task" });
        
    }
}



exports.getTasksByProject=async(req,res)=>{
    try {
         const { projectId } = req.params;
         const { status } = req.query;

         // Ensure project belongs to this user
         const project = await projectModel.findOne({ _id: projectId, user: req.userId });
        if (!project) return res.status(404)

        const filter = { project: projectId };
        if (status) filter.status = status;


         const tasks = await taskModel.find(filter);
          res.json(tasks);
 
    } catch (error) {
        res.status(500).json({ message: "Could not fetch tasks" });
        
    }
}


exports.updateTask=async(req,res)=>{
    try {
        const { id } = req.params;
        // Ensure task belongs to a project owned by user
        const task = await taskModel.findById(id).populate("project");
        if (!task || String(task.project.user) !== req.userId) {
            return res.status(404).json({ message: "Task not found or unauthorized" });
        }

        const { title, description, status, dueDate } = req.body;

            task.title = title ?? task.title;
            task.description = description ?? task.description;
            task.status = status ?? task.status;
            task.dueDate = dueDate ?? task.dueDate;

    await task.save();
    res.json(task);
        
    } catch (error) {
        res.status(500).json({ message: "Could not update task" });
        
    }
}


exports.deleteTask=async(req,res)=>{
    try {
        const { id } = req.params;

    const task = await taskModel.findById(id).populate("project");
    if (!task || String(task.project.user) !== req.userId) {
      return res.status(404).json({ message: "Task not found or unauthorized" });
    }

    await task.deleteOne();
    res.json({ message: "Task deleted" });

    } catch (error) {
            res.status(500).json({ message: "Could not delete task" });

    }
}