import express from "express"
import { markAttendance, getMyAttendance, getMeetingAttendance } from "../controllers/attendanceController.js"
import { jwtMiddleware } from "../middleware/jwtMiddleware.js"

const router = express.Router()

router.post("/markattendence", jwtMiddleware, markAttendance)
router.get("/myattendence", jwtMiddleware, getMyAttendance)
router.get("/:meetingId", jwtMiddleware, getMeetingAttendance)

export default router