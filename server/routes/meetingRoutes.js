import express from "express"
import { createMeeting, getMeetingById, getMeetings, verifyMeeting } from "../controllers/meetingController.js"
import { jwtMiddleware } from "../middleware/jwtMiddleware.js"

const router = express.Router()

router.post("/createmeeting", jwtMiddleware, createMeeting)
router.get("/getmeetings", jwtMiddleware, getMeetings)
router.get("/getmeeting/:id", jwtMiddleware, getMeetingById)
router.post("/verifymeeting", jwtMiddleware, verifyMeeting)

export default router