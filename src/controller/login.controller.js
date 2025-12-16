const bcrypt = require("bcryptjs");
const User = require("../model/user.model.js");
const { generateToken } = require("../utils/generatetoken.js");

const LoginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // 3. Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // 4. Generate JWT
    const token = generateToken(user);

    // 5. Success response
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
    
  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  LoginController,
};
