const express = require("express");
const {
  createMealPlan,
  generateAiMealPlan,
  getUserMealPlans,
  getMealPlanById,
  deleteMealPlan,
} = require("../controllers/mealPlanController");

const validateObjectId = require("../middleware/validateObjectId");

const router = express.Router();

// @route   POST /api/meal-plans
// @desc    Create a meal plan manually
router.post("/", validateObjectId("user", "body"), createMealPlan);

// @route   POST /api/meal-plans/ai-generate
// @desc    Generate a meal plan using AI
router.post("/ai-generate", validateObjectId("userId", "body"), generateAiMealPlan);

// @route   GET /api/meal-plans/user/:userId
// @desc    Get all meal plans for a user
router.get("/user/:userId", validateObjectId("userId", "params"), getUserMealPlans);

// @route   GET /api/meal-plans/:id
// @desc    Get a single meal plan
router.get("/:id", validateObjectId("id", "params"), getMealPlanById);

// @route   DELETE /api/meal-plans/:id
// @desc    Delete a meal plan
router.delete("/:id", validateObjectId("id", "params"), deleteMealPlan);

module.exports = router;
