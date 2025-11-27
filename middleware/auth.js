const AppError = require("../utils/AppError");

const auth = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];

  if (!apiKey) {
    return next(new AppError("No API key provided", 401));
  }

  if (apiKey !== process.env.API_KEY) {
    return next(new AppError("Invalid API key", 401));
  }

  next();
};

module.exports = auth;
