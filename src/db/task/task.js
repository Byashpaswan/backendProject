const mongoose=require('mongoose');

const {task}=require('../models/index');


task.statics.deleteAll=async function(){
    return await this.deleteMany({});
}

task.statics.getTasksByProjectId=async function(projectId){
    return await this.find({ project: projectId });
}

task.statics.createTaskForProject=async function(projectId, taskData){
    const task = new this({
        ...taskData,
        project: projectId
    });
    return await task.save();
}
task.statics.findById=async function(filter){
    return await this.findOne(filter);
}

task.statics.deleteTask=async function(filter){
    return await this.findByIdAndDelete(filter);
}

module.exports=mongoose.model('task',task);