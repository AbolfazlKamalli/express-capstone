const auth = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    // For now, we check against process.env.API_KEY. 
    // If not set, it might block everything, which is expected until configured.
    if (!apiKey || apiKey !== process.env.API_KEY) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    next();
};

module.exports = auth;
