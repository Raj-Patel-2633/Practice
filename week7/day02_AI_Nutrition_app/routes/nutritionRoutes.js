const express = require("express");
const {
  createNutritionLog,
  getUserNutritionLogs,
  getNutritionLogById,
  updateNutritionLog,
  analyzeNutritionForUser,
} = require("../controllers/nutritionController");

const validateObjectId = require("../middleware/validateObjectId");

const router = express.Router();

// @route   POST /api/nutrition/log
// @desc    Add a nutrition log entry for the day
router.post("/log", validateObjectId("user", "body"), createNutritionLog);

// @route   GET /api/nutrition/log/user/:userId
// @desc    Get all nutrition logs for a user
router.get("/log/user/:userId", validateObjectId("userId", "params"), getUserNutritionLogs);

// @route   GET /api/nutrition/log/:id
// @desc    Get a single log entry
router.get("/log/:id", validateObjectId("id", "params"), getNutritionLogById);

// @route   PUT /api/nutrition/log/:id
// @desc    Update a nutrition log
router.put("/log/:id", validateObjectId("id", "params"), updateNutritionLog);

// @route   POST /api/nutrition/analyze
// @desc    Analyze nutrition data using AI
router.post("/analyze", validateObjectId("userId", "body"), analyzeNutritionForUser);

module.exports = router;
