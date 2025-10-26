import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import Role from "../models/roleModel.js";
import User from "../models/userModel.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

async function seedAdmin() {
  try {
    // 1️⃣ Connect to MongoDB
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // 2️⃣ Create roles if missing
    const baseRoles = ["Admin", "Principal", "Teacher", "Student", "Parent"];
    for (const name of baseRoles) {
      const existing = await Role.findOne({ name });
      if (!existing) {
        await Role.create({ name });
        console.log(`✅ Role created: ${name}`);
      }
    }

    // 3️⃣ Fetch Admin role
    const adminRole = await Role.findOne({ name: "Admin" });

    // 4️⃣ Create default admin user if missing
    let admin = await User.findOne({ email: "admin@school.com" });
    if (!admin) {
      const password = "admin123";
      const salt = await bcrypt.genSalt(10);
      const hashed = await bcrypt.hash(password, salt);

      admin = await User.create({
        name: "System Administrator",
        email: "admin@school.com",
        password: hashed,
        role: adminRole._id,
      });

      console.log("✅ Admin user created!");
      console.log(`   Email: admin@school.com`);
      console.log(`   Password: ${password}`);
    } else {
      console.log("🔁 Admin user already exists");
    }

    console.log("🎉 Seeding completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding admin:", err);
    process.exit(1);
  }
}

seedAdmin();
