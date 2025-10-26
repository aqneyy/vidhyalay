import mongoose from "mongoose";

const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    enum: ["Admin", "Principal", "Teacher", "Student", "Parent"]
  },
});

const Role = mongoose.model("Role", roleSchema);
export default Role;
