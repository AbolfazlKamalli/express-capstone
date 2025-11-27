const logStore = require("../utils/logStore");

const logger = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    const logMessage = `${new Date().toISOString()} - ${req.method} ${
      req.originalUrl || req.url
    } ${res.statusCode} ${duration}ms`;
    console.log(logMessage);
    logStore.addLog(logMessage);
  });

  next();
};

module.exports = logger;
