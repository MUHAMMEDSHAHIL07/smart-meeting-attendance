import userModel from "../models/userModel.js"

export const getUserProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select("-password")
    if (!user) return res.status(404).json({ message: "User not found" })
    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.id
    const { name, phone, address, aboutUser, skills } = req.body
    const profileImage = req.file ? req.file.path : undefined

    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      {
        name,
        phone,
        address,
        aboutUser,
        skills,
        ...(profileImage && { profileImage }),
      },
      { new: true }
    ).select("-password")

    res.status(200).json({ message: "Profile updated successfully", user: updatedUser })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
