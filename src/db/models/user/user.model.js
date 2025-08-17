const Mongoose=require('mongoose');


const userSchema=Mongoose.Schema({
    email:{
        type:String,
        require:true
    },
    password: { 
        type: String, 
        required: true 
    }
},{
    timestamps: true
})


module.exports=userSchema;