const express = require("express");
const {
  registerUser,
  getUserProfile,
  updateHealthProfile,
} = require("../controllers/userController");

const validateObjectId = require("../middleware/validateObjectId");

const router = express.Router();

// @route   POST /api/users/register
// @desc    Register a new user
router.post("/register", registerUser);

// @route   GET /api/users/:id
// @desc    Get user profile
router.get("/:id", validateObjectId("id", "params"), getUserProfile);

// @route   PUT /api/users/:id/health-profile
// @desc    Update user health profile
router.put("/:id/health-profile", validateObjectId("id", "params"), updateHealthProfile);

module.exports = router;
