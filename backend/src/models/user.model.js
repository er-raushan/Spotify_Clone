import mongoose from "mongoose";

const userSchema =new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "username should be unique"],
    required: [true, "Add your username"],
  },
  email: {
    type: String,
    unique: [true, "email should be unique"],
    required: [true, "Add your email"],
  },
  password: {
    type: String,
    required: [true, "Add your password"],
  },
  role:{
    type:String,
    enum:['user','artist'],
    default:'user'

  }
});


const userModel=mongoose.model("users",userSchema);
export default userModel;



