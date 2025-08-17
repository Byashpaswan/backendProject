const Mongoose=require('mongoose');
const ObjectId=Mongoose.Schema.Types.ObjectId;


const taskSchema=Mongoose.Schema({
    title:{
        type:String,
        require:true
    },
    description: { 
        type: String, 
    },
    status:{
        type: String,
        enum: ["todo", "in-progress", "done"], 
        default: "todo"
    },
    dueDate: {
        type:Date
    },
    project: {
        type: ObjectId, 
         ref: "Project", required: true 
        }

},{
    timestamps: true
})


module.exports=taskSchema;