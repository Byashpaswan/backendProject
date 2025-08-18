const mongoose=require('mongoose');

const {user} =require('../models/index');



user.statics.deleteAll=async function(){
    return await this.deleteMany({});
}

user.statics.findByEmail=async function(  filter){
    return await this.findOne(filter);
}

user.statics.findById=async function(filter){
    return await this.findOne(filter)
}


module.exports=mongoose.model('user',user);