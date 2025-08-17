const mongoose=require('mongoose');

const {task}=require('../models/index');


task.statics.deleteAll=async function(){
    return await this.deleteMany({});
}

module.exports=mongoose.model('task',task);