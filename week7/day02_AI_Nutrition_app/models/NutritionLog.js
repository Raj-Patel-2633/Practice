const mongoose = require("mongoose");

const nutritionLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    meals: [
      {
        mealType: {
          type: String,
          enum: ["breakfast", "lunch", "dinner", "snack"],
          required: true,
        },
        name: { type: String, required: true },
        calories: { type: Number, default: 0 },
        protein: { type: Number, default: 0 },  // grams
        carbs: { type: Number, default: 0 },    // grams
        fat: { type: Number, default: 0 },      // grams
        quantity: { type: String },             // e.g. "200g", "1 cup"
        loggedAt: { type: Date, default: Date.now },
      },
    ],
    totalCalories: { type: Number, default: 0 },
    totalProtein: { type: Number, default: 0 },
    totalCarbs: { type: Number, default: 0 },
    totalFat: { type: Number, default: 0 },
    waterIntakeLiters: { type: Number, default: 0 },
    notes: { type: String },
  },
  { timestamps: true }
);

// Auto-calculate totals before saving
nutritionLogSchema.pre("save", function (next) {
  this.totalCalories = this.meals.reduce((sum, m) => sum + (m.calories || 0), 0);
  this.totalProtein  = this.meals.reduce((sum, m) => sum + (m.protein  || 0), 0);
  this.totalCarbs    = this.meals.reduce((sum, m) => sum + (m.carbs    || 0), 0);
  this.totalFat      = this.meals.reduce((sum, m) => sum + (m.fat      || 0), 0);
  next();
});

module.exports = mongoose.model("NutritionLog", nutritionLogSchema);
