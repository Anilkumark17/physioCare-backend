const bcrypt = require("bcryptjs");
const models = require("../model");

const { User } = models;

const seedAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({
      email: "admin@gmail.com",
    });

    if (existingAdmin) {
      console.log("✅ Admin user already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    const adminUser = new User({
      name: "Dr Priya",
      email: "admin@gmail.com",
      password: hashedPassword,
      role: "doctor",
    });

    await adminUser.save();

    console.log("✅ Admin user seeded successfully");
  } catch (error) {
    console.error("❌ Error seeding admin user:", error);
  }
};

module.exports = {
  seedAdmin,
};
