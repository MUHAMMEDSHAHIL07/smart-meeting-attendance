import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
  {
    name: {
         type: String,
        required: true 
    },
    email: { 
        type: String, 
        required: true,
        unique: true
    },
    password: {
         type: String,
         required: true
    }, 
    phone: { 
        type: String 
    },
    dob: { 
        type: Date
    },
    gender: {
         type: String,
         enum: ["Male", "Female", "Other"] 
    },
    profileImage: {
         type: String
    },
    address: { 
        type: String 
    },
    aboutUser: {
         type: String 
    },
    skills: { 
        type: [String] 
    },
  },
  { timestamps: true }
)

export default mongoose.model("user", userSchema)