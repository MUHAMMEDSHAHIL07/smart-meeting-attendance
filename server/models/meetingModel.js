import mongoose from "mongoose"

const meetingSchema = new mongoose.Schema(
  {
    topic: { 
        type: String,
        required: true
    },
    amount: {
         type: Number
    },
    startTime: { 
        type: Date,
        required: true 
    },
    endTime: { 
        type: Date,
        required: true
    },
    lat: {
         type: Number,
        required: true
    },
    lng: { 
        type: Number,
        required: true
    },
    qrCode: { 
        type: String
    }, 
    createdBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "user", 
        required: true
    },
  },
  { timestamps: true }
)

export default mongoose.model("meeting", meetingSchema)