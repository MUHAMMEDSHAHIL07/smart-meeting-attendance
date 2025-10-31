import mongoose from "mongoose"

const attendanceSchema = new mongoose.Schema(
  {
    meeting: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "meeting",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
    location: {
      lat: { type: Number },
      long: { type: Number },
    },
    status: {
      type: String,
      enum: ["present", "invalid"],
      default: "present",
    },
  },
  { timestamps: true }
)

export default mongoose.model("attendence", attendanceSchema)