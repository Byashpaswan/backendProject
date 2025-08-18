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


exports.updateTask = async (req, res) => {
  try {
    // Check if request body has data
    if (!Object.keys(req.body).length) {
      return res.status(400).json({ message: "Please provide task data" });
    }

    const { id } = req.params;

    // Fetch the task by ID
    const task = await taskModel.findById({ _id: id });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const { title, description, status, dueDate } = req.body;

    // Update only provided fields
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;
    if (dueDate !== undefined) task.dueDate = dueDate;

    // Save and return updated task
    const updatedTask = await task.save();

    return res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Could not update task",
      error: error.message,
    });
  }
};


exports.deleteTask=async(req,res)=>{
  
  try {
    const { id } = req.params;

     if (!mongooseObjectId.isValid(id)) {
          return res.status(400).json({ message: "Invalid task ID" });
    }
    const task = await taskModel.deleteTask({ _id: id });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Delete task error:", error);
    res.status(500).json({ message: "Could not delete task" });
  }
}
