const User = require("../model/user.model.js");

const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "User profile fetched successfully",
      user,
    });
  } catch (error) {
    console.error("❌ Get user profile error:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = getUserProfile;
