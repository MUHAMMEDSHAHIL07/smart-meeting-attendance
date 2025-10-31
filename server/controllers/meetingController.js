import attendanceModel from "../models/attendanceModel.js"
import meetingModel from "../models/meetingModel.js"
import QRCode from "qrcode"

export const createMeeting = async (req, res) => {
  try {
    const { topic, amount, startTime, endTime, lat, lng } = req.body
    const userId = req.user.id  

    if (!topic || !startTime || !endTime || !lat || !lng) {
      return res.status(400).json({ message: "fill all fields" })
    }

    const meeting = await meetingModel.create({
      topic,
      amount,
      startTime,
      endTime,
      lat,
      lng,
      createdBy: userId,
    })

    const qrPayload  = {
      meetingId: meeting._id,
      expiresAt: endTime,
    }

    const qrCode  = await QRCode.toDataURL(JSON.stringify(qrPayload))
    meeting.qrCode = qrCode 
    await meeting.save()

    res.status(201).json({
      message: "Meeting created successfully",
      meeting: meeting,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getMeetings = async (req, res) => {
  try {
    const userId = req.user.id
    const meetings = await meetingModel.find({ createdBy: userId })
    res.status(200).json(meetings)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getMeetingById = async (req, res) => {
  try {
    const meeting = await meetingModel.findById(req.params.id)
    if (!meeting) return res.status(404).json({ message: "Meeting not found" })
    res.status(200).json(meeting)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const verifyMeeting = async (req, res) => {
  try {
    const { meetingId } = req.body
    const userId = req.user.id
    const meeting = await meetingModel.findById(meetingId)
    if (!meeting) return res.status(404).json({ message: "Invalid QR code" })

    if (new Date() > new Date(meeting.endTime)) {
      return res.status(400).json({ message: "meeting expired" })
    }
    const existingAttendance = await attendanceModel.findOne({
      meeting: meetingId,
      user: userId,
    })
    if (existingAttendance) {
      return res.status(400).json({ message: "Attendance already marked" })
    }
     const attendance = await attendanceModel.create({
      meeting: meetingId,
      user: userId,
      status: "present",
    })
    res.status(200).json({ message: "QR verified", meeting ,attendance})
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
