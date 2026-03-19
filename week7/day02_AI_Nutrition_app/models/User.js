const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
    // Health profile for nutrition planning
    healthProfile: {
      age: { type: Number },
      gender: { type: String, enum: ["male", "female", "other"] },
      weightKg: { type: Number },
      heightCm: { type: Number },
      activityLevel: {
        type: String,
        enum: ["sedentary", "light", "moderate", "active", "very_active"],
        default: "moderate",
      },
      dietaryGoal: {
        type: String,
        enum: ["weight_loss", "muscle_gain", "maintenance", "general_health"],
        default: "general_health",
      },
      dietaryRestrictions: [{ type: String }], // e.g. ["vegan", "gluten-free"]
      allergies: [{ type: String }],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
