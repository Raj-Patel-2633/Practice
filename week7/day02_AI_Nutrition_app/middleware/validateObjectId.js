const mongoose = require("mongoose");

/**
 * Middleware to validate MongoDB ObjectId
 * Can check ID in params OR body
 * @param {string} paramName - Name of the parameter to check (default: 'id')
 * @param {string} location - Location of the parameter ('params' or 'body', default: 'params')
 */
const validateObjectId = (paramName = "id", location = "params") => {
  return (req, res, next) => {
    const id = req[location][paramName];

    if (!id) {
      return res.status(400).json({ 
        success: false, 
        message: `Missing ${location} parameter: ${paramName}` 
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid MongoDB ObjectId: ${id} in ${location}.${paramName}`,
      });
    }

    next();
  };
};

module.exports = validateObjectId;
