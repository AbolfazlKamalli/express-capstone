const logs = [];
const MAX_LOGS = 50;

const addLog = (log) => {
    logs.unshift(log); // Add to beginning
    if (logs.length > MAX_LOGS) {
        logs.pop(); // Remove oldest
    }
};

const getLogs = () => logs;

module.exports = {
    addLog,
    getLogs
};
