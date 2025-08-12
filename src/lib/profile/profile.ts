import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    companyOrUniversity:{
        type:String,
        required:true
    },
    idea:{
        type:String,
        required:true
    },
    interest:{
        type:String,
        required:true
    },
    
});

const profile = mongoose.model("profile",profileSchema);

export {profile};

