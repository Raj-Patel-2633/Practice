const MealPlan = require("../models/MealPlan");
const { generateMealPlan } = require("../services/aiService");

// Create a meal plan manually
const createMealPlan = async (req, res, next) => {
  try {
    const mealPlan = await MealPlan.create(req.body);
    res.status(201).json({ message: "Meal plan created", mealPlan });
  } catch (error) {
    next(error);
  }
};

// Generate a meal plan using AI and persist it
const generateAiMealPlan = async (req, res, next) => {
  try {
    const { userId, healthProfile, preferences } = req.body;
    const aiMealPlan = await generateMealPlan(healthProfile, preferences);

    const mealPlan = await MealPlan.create({
      user: userId,
      ...aiMealPlan,
      aiGenerated: true,
    });

    res.status(201).json({ message: "AI meal plan generated", mealPlan });
  } catch (error) {
    next(error);
  }
};

// Get all meal plans for a specific user
const getUserMealPlans = async (req, res, next) => {
  try {
    const mealPlans = await MealPlan.find({ user: req.params.userId }).sort({
      createdAt: -1,
    });
    res.json(mealPlans);
  } catch (error) {
    next(error);
  }
};

// Get a single meal plan by id
const getMealPlanById = async (req, res, next) => {
  try {
    const mealPlan = await MealPlan.findById(req.params.id).populate(
      "user",
      "name email"
    );
    if (!mealPlan) {
      return res.status(404).json({ message: "Meal plan not found" });
    }
    res.json(mealPlan);
  } catch (error) {
    next(error);
  }
};

// Delete a meal plan
const deleteMealPlan = async (req, res, next) => {
  try {
    const mealPlan = await MealPlan.findByIdAndDelete(req.params.id);
    if (!mealPlan) {
      return res.status(404).json({ message: "Meal plan not found" });
    }
    res.json({ message: "Meal plan deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMealPlan,
  generateAiMealPlan,
  getUserMealPlans,
  getMealPlanById,
  deleteMealPlan,
};
