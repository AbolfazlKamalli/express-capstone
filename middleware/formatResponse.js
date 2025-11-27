/**
 * Format Response Middleware
 * Standardizes all successful API responses with a consistent format
 */
const formatResponse = (req, res, next) => {
  const originalJson = res.json;

  res.json = function (data) {
    // If the data is already in error format (from error handler), don't wrap it
    if (data && (data.status === "error" || data.error)) {
      return originalJson.call(this, data);
    }

    // Wrap successful responses in standard format
    return originalJson.call(this, {
      success: true,
      data: data || null,
      timestamp: new Date().toISOString(),
    });
  };

  next();
};

module.exports = formatResponse;
