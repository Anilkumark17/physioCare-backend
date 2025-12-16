const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");

const autherization = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    console.error("❌ Authorization error:", error);
    return res.status(401).json({ 
      message: "Invalid or expired token",
      error: error.message 
    });
  }
};

module.exports = {
  autherization,
};
