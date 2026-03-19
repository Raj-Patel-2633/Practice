const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema({
  name: { type: String, required: true },
  calories: { type: Number },
  protein: { type: Number }, // grams
  carbs: { type: Number },   // grams
  fat: { type: Number },     // grams
  ingredients: [{ type: String }],
  notes: { type: String },
});

const mealPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Meal plan title is required"],
      trim: true,
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    dailyCalorieTarget: { type: Number },
    meals: {
      breakfast: [mealSchema],
      lunch: [mealSchema],
      dinner: [mealSchema],
      snacks: [mealSchema],
    },
    aiGenerated: { type: Boolean, default: false },
    aiPromptUsed: { type: String }, // Store the prompt used for AI generation
  },
  { timestamps: true }
);

module.exports = mongoose.model("MealPlan", mealPlanSchema);
