const mongoose=require('mongoose');
const mongooseObjectId=mongoose.Types.ObjectId;

const projectModel=require('../../db/project/project');
const taskModel=require('../../db/task/task');
const Response=require('../../helper/Response');
const { payloadType } = require('../../constants/config');



exports.createProject=async(req,res)=>{
  
    try {
    const { title, description } = req.body;

    //  Validation
    if (!title) {
      let response = Response.error();
      response.error = ["Title is required"];
      response.msg = "Validation failed";
      return res.status(400).json(response);
    }

    // Create project
    const createData = await projectModel.create({
      title,
      description,
      user: req.userId, // set by auth middleware
    });

    // Success response
    let response = Response.success();
    response.payloadType = payloadType.object;
    response.payload = createData;
    response.msg = "Project created successfully";
    return res.status(201).json(response);

  } catch (error) {
    let response = Response.error();
    response.error = [error.message];
    response.msg = "Could not create project";
    return res.status(500).json(response);
  }
}


exports.getProject=async(req,res)=>{
    try {
         console.log("Fetching projects for user:", req.userId);

         if (!mongooseObjectId.isValid(req.userId)) {
            console.log("invalid--",req.userId)
            let response = Response.error();
            response.error = ["Invalid User ID"];
            response.msg = `Invalid User ID: ${req.userId}`;
            return res.status(400).json(response);
        }
         
        const userId = new mongoose.Types.ObjectId(req.userId);

        // ✅ Pagination params
        let page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 10;
        let skip = (page - 1) * limit;

         let search = req.query.search || "";
       
        const { projects, pagination } = await projectModel.findProjects({
            filter: { user: userId},
            page: parseInt(req.query.page) || 1,
            limit: parseInt(req.query.limit) || 10,
            search: req.query.search || "",
            });


        if (!projects || projects.length === 0) {
            let response = Response.error();
            response.error = ["No record found"];
            response.msg = `No record found for this UserId: ${req.userId}`;
            return res.status(404).json(response);
    }

        let response = Response.success();
        response.payloadType = payloadType.array;
        response.payload = { projects, pagination };
        response.msg = "Successfully fetched projects";

         return res.status(200).json(response);
        
    } catch (error) {

        let response=Response.error();
            response.error=[error.message];
            response.msg="Could not fetch projects";
            return res.status(500).json(response);

       }
}


exports.getProectById=async(req,res)=>{
    try {
         const userId = req.userId;
        const projectId = req.params.id;

        if (!mongooseObjectId.isValid(userId)) {
            return res.status(400).json({ message: "Invalid User ID" });
        }
        if (!mongooseObjectId.isValid(projectId)) {
            return res.status(400).json({ message: "Invalid Project ID" });
        }
        // const filter = { "_id": mongoose.Types.ObjectId(req.params.id), "user": mongoose.Types.ObjectId(req.userId) };
         const filter = { _id: new mongooseObjectId(projectId), user: new mongooseObjectId(userId) };

        const project = await projectModel.getOneProject(filter);

        if (!project ||project.length==0 ) {
            // return res.status(404).json({ message: "Project not found" });
            let response=Response.error();
            response.msg="Project not found";
            response.error=['project Not found with credential'];
           return res.status(404).json(response)
        }

        let response=Response.success();
           response.msg='success';
           response.payloadType=payloadType.array;
           response.payload=project;
         return res.status(200).json(response);
        
    } catch (error) {
        let response=Response.error();
        response.error=[error.message]
        response.msg="Could not fetch project";

       return res.status(500).json(response);
    }
}


exports.updateProject=async(req,res)=>{
    try {
         if (!req.params.id) {
                return res.status(400).json({ message: "Project ID is required" });
            }

            const projectId = req.params.id;
            if (!mongooseObjectId.isValid(projectId)) {
                return res.status(400).json({ message: "Invalid Project ID" });
            }

            const { title, description, status } = req.body;
            const update = {};
            if (title) update.title = title;
            if (description) update.description = description;
            if (status) update.status = status;

             let options={new:true};
        
            if (Object.keys(update).length === 0) {
                return res.status(400).json({ message: "No valid fields provided to update" });
            }
            const filter = { _id: projectId, user: req.userId };

         const project = await projectModel.updateProject(filter,update,options);

        if (!project){
            let response=Response.error();
            response.msg="Project not found";
            response.error=['project Not found with credential'];
           return res.status(404).json(response)

        }
       let response=Response.success();
           response.msg='success';
           response.payloadType=payloadType.array;
           response.payload=project;
         return res.status(200).json(response);
    } catch (error) {
            let response=Response.error();
            response.msg="Project not found";
            response.error=[error.message];
           return res.status(500).json(response);
        
    }
}

exports.deleteProject=async(req,res)=>{
    try {
        const projectId = req.params.id;

    if (!mongooseObjectId.isValid(projectId)) {
      return res.status(400).json({ message: "Invalid Project ID" });
    }

    const project = await projectModel.deleteProject({_id: projectId,user: req.userId});

    if (!project) {
      return res.status(404).json({ message: "Project not found or unauthorized" });
    }

    return res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
        return res.status(500).json({ message: "Error deleting project",error: error.message});
  }
}

exports.getTasksByProjectId=async(req,res)=>{
    try {
        const projectId = req.params.id;

        if (!mongooseObjectId.isValid(projectId)) {
            return res.status(400).json({ message: "Invalid Project ID" });
        }

        const tasks = await taskModel.getTasksByProjectId(projectId);

        if (!tasks || tasks.length === 0) {
            return res.status(404).json({ message: "No tasks found for this project" });
        }

        return res.status(200).json({ message: "Tasks fetched successfully", tasks });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching tasks", error: error.message });
    }
}


exports.createTaskForProject=async(req,res)=>{
    try {
        const projectId = req.params.id;

        if (!mongooseObjectId.isValid(projectId)) {
            return res.status(400).json({ message: "Invalid Project ID" });
        }

        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({ message: "Title and description are required" });
        }

        const task = await taskModel.createTaskForProject(projectId, { title, description });

        return res.status(201).json({ message: "Task created successfully", task });
    } catch (error) {
        return res.status(500).json({ message: "Error creating task", error: error.message });
    }
}
