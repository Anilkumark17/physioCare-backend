const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,        // ✅ FIXED
      email: user.email,
      role: user.role,
    },
    JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

module.exports = {
  generateToken,
};
