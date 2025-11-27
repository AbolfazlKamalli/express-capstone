/**
 * Async Handler Wrapper
 * Wraps async route handlers to catch promise rejections and pass them to error handler
 * Eliminates the need for try/catch blocks in every async controller
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = asyncHandler;
