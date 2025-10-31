import { getDistance } from "../config/calculateDistance.js"
import attendanceModel from "../models/attendanceModel.js"
import meetingModel from "../models/meetingModel.js"


export const markAttendance = async (req, res) => {
  try {
    const { meetingId , userLat, userLon } = req.body
    const userId = req.user.id

    const meeting = await meetingModel.findById(meetingId)
    if (!meeting) return res.status(404).json({ message: "Meeting not found" })

    if (new Date() > new Date(meeting.endTime)) {
      return res.status(400).json({ message: "Meeting expired" })
    }
    if (!userLat || !userLon) {
      return res.status(400).json({ message: "Location permission is required to mark attendance." });
    }
    
    const distance = getDistance(
      meeting.lat,
      meeting.lng, 
      userLat,
      userLon
    )

    if (distance > 500) {
      return res.status(400).json({
        message: `You are too far away (${Math.round(distance)}m). Move closer (within 500m) to check in.`,
      })
    }

    const existing = await attendanceModel.findOne({ meeting: meetingId, user: userId })
    if (existing) {
      return res.status(400).json({ message: "Already marked attendance" })
    }

    const attendance = await attendanceModel.create({
      meeting: meetingId,
      user: userId,
      status: "present",
    })

    res.status(201).json({ message: "Attendance marked successfully", attendance })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getMyAttendance = async (req, res) => {
  try {
    const userId = req.user.id
    const attendance = await attendanceModel.find({ user: userId }).populate("meeting")
    res.status(200).json(attendance)
  } catch (error) {
    res.status(500).json({ message:  error.message })
  }
}

export const getMeetingAttendance = async (req, res) => {
  try {
    const { meetingId } = req.params
    const attendance = await attendanceModel.find({ meeting: meetingId }).populate("user")
    res.status(200).json(attendance)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
