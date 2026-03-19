const NutritionLog = require("../models/NutritionLog");
const { analyzeNutritionWithAI } = require("./aiService");

/**
 * Retrieve and summarise nutrition logs for a given user + period,
 * then pass them to the AI service for analysis.
 * @param {Array}  logs   - Pre-fetched NutritionLog documents
 * @param {String} period - "week" | "month"
 * @returns {Object} { summary, aiAnalysis }
 */
const analyzeNutrition = async (logs, period = "week") => {
  if (!logs || logs.length === 0) {
    return { summary: null, aiAnalysis: "No nutrition data available to analyse." };
  }

  // Build a simple numeric summary
  const summary = {
    totalDays: logs.length,
    avgCalories: average(logs.map((l) => l.totalCalories)),
    avgProtein:  average(logs.map((l) => l.totalProtein)),
    avgCarbs:    average(logs.map((l) => l.totalCarbs)),
    avgFat:      average(logs.map((l) => l.totalFat)),
    avgWater:    average(logs.map((l) => l.waterIntakeLiters)),
  };

  const aiAnalysis = await analyzeNutritionWithAI(logs, period);

  return { summary, aiAnalysis };
};

/**
 * Calculate the daily calorie target using the Mifflin-St Jeor equation.
 * @param {Object} healthProfile - User health profile
 * @returns {number} Recommended daily calories (TDEE)
 */
const calculateCalorieTarget = (healthProfile) => {
  const { age, gender, weightKg, heightCm, activityLevel, dietaryGoal } = healthProfile;

  // Mifflin-St Jeor BMR
  let bmr =
    gender === "male"
      ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
      : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;

  const activityMultipliers = {
    sedentary:  1.2,
    light:      1.375,
    moderate:   1.55,
    active:     1.725,
    very_active: 1.9,
  };

  let tdee = bmr * (activityMultipliers[activityLevel] || 1.55);

  // Adjust for goal
  if (dietaryGoal === "weight_loss")  tdee -= 500;
  if (dietaryGoal === "muscle_gain")  tdee += 300;

  return Math.round(tdee);
};

// ─── Helpers ────────────────────────────────────────────────────────────────

const average = (arr) =>
  arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0;

module.exports = { analyzeNutrition, calculateCalorieTarget };
