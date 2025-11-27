const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  if (process.env.NODE_ENV === "development") {
    console.error(err.stack);
  }

  // Prepare error response
  const errorResponse = {
    success: false,
    error: {
      message: err.message,
      status: err.statusCode,
    },
  };

  // Add validation details if present
  if (err.details) {
    errorResponse.error.details = err.details;
  }

  // Include stack trace in development mode
  if (process.env.NODE_ENV === "development") {
    errorResponse.error.stack = err.stack;
  }

  res.status(err.statusCode).json(errorResponse);
};

module.exports = errorHandler;
