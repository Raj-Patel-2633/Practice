const NutritionLog = require("../models/NutritionLog");
const { analyzeNutrition } = require("../services/nutritionService");

// Create a nutrition log entry for the day
const createNutritionLog = async (req, res, next) => {
  try {
    const nutritionLog = await NutritionLog.create(req.body);
    res
      .status(201)
      .json({ message: "Nutrition log created", log: nutritionLog });
  } catch (error) {
    next(error);
  }
};

// Get all nutrition logs for a specific user
const getUserNutritionLogs = async (req, res, next) => {
  try {
    const nutritionLogs = await NutritionLog.find({
      user: req.params.userId,
    }).sort({
      date: -1,
    });
    res.json(nutritionLogs);
  } catch (error) {
    next(error);
  }
};

// Get a single nutrition log by id
const getNutritionLogById = async (req, res, next) => {
  try {
    const nutritionLog = await NutritionLog.findById(req.params.id);
    if (!nutritionLog) {
      return res.status(404).json({ message: "Log not found" });
    }
    res.json(nutritionLog);
  } catch (error) {
    next(error);
  }
};

// Update a nutrition log
const updateNutritionLog = async (req, res, next) => {
  try {
    const nutritionLog = await NutritionLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!nutritionLog) {
      return res.status(404).json({ message: "Log not found" });
    }
    res.json({ message: "Log updated", log: nutritionLog });
  } catch (error) {
    next(error);
  }
};

// Analyze nutrition data using AI
const analyzeNutritionForUser = async (req, res, next) => {
  try {
    const { userId, period } = req.body;
    const nutritionLogs = await NutritionLog.find({ user: userId })
      .sort({ date: -1 })
      .limit(30);
    const analysis = await analyzeNutrition(nutritionLogs, period);
    res.json({ analysis });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createNutritionLog,
  getUserNutritionLogs,
  getNutritionLogById,
  updateNutritionLog,
  analyzeNutritionForUser,
};
