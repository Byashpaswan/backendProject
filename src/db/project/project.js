const mongoose=require('mongoose');
const {project}=require('../models/index');



project.statics.getOneProject=async function(filter){
     return await this.findOne(filter);
}

project.statics.updateProject=async function(filter,update,option){
     return await this.findOneAndUpdate(filter,update,option);
}


project.statics.deleteProject=async function(filter){
     return await this.findOneAndDelete(filter);
}

project.statics.deleteAll=async function(){
    return await this.deleteMany({});
}

project.statics.findProject=async function(filter){
    return await this.find(filter);
}

project.statics.findProjects = async function ({ filter, page = 1, limit = 10, search = "" }) {
  try {
    // ✅ Build search filter
    let searchFilter = {};
    if (search.trim() !== "") {
      searchFilter = {
        $or: [
          { title: { $regex: search, $options: "i" } },       // match title
          { description: { $regex: search, $options: "i" } }, // match description
        ],
      };
    }

    // ✅ Merge filters
    const finalFilter = { ...filter, ...searchFilter };

    // ✅ Pagination values
    const skip = (page - 1) * limit;

    // ✅ Fetch paginated projects
    const projects = await this.find(finalFilter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }); // newest first

    // ✅ Count total for pagination
    const total = await this.countDocuments(finalFilter);

    return {
      projects,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch (err) {
    throw new Error("Error fetching projects: " + err.message);
  }
};


module.exports=mongoose.model('project',project);