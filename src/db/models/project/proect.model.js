const Mongoose=require('mongoose');
const ObjectId=Mongoose.Schema.Types.ObjectId;



const projectSchema=Mongoose.Schema({
    title: { 
        type: String,
        required: true
    },
    description:{
        type:String
    },
    status: { 
        type: String, 
        enum: ["active", "completed"], 
        default: "active" 
    },
    user: { 
        type: ObjectId, 
        ref: "User", 
        required: true
     }
  
},{ timestamps: true })


module.exports=projectSchema;