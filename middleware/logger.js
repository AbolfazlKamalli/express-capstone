const logStore = require('../utils/logStore');

const logger = (req, res, next) => {
    const logMessage = `${new Date().toISOString()} - ${req.method} ${req.url}`;
    console.log(logMessage);
    logStore.addLog(logMessage);
    next();
};

module.exports = logger;
