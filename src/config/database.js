const mongoose = require("mongoose");
const { MONGODB_URI } = require("./index.js");
const { seedAdmin } = require("../seeder/admin-seed.js");

const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ MongoDB connected successfully");

    await seedAdmin(); // ✅ correct usage
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

module.exports = {
  connectDB,
};
