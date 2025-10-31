import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import userModel from "../models/userModel.js"

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, dob, gender, address, aboutUser, skills } = req.body
    const profileImage = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff`

    const existingUser = await userModel.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
      phone,
      dob,
      gender,
      profileImage,
      address,
      aboutUser,
      skills,
    })

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await userModel.findOne({ email })
    if (!user) return res.status(404).json({ message: "User not found" })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" })

    const token = jwt.sign({ id: user._id, email: user.email },process.env.JWT_SECRET,{ expiresIn: "1d" })
    res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: 'None',
            maxAge: 24 * 60 * 60 * 1000
        })
    res.status(200).json({
      message: "Login successful",
      userId: user._id,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}