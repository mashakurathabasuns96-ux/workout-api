module.exports = (req, res, next) => {
    const apiKey = req.header('x-api-key');
    if (apiKey && apiKey === process.env.API_KEYS) {
        next();
    } else {
        res.status(401).json({ message: 'Invalid API key'});
    }
};