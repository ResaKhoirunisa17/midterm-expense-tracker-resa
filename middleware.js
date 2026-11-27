const AUTH_TOKEN = "resa-expense-secret-2026";

// Logger middleware
const logger = (req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
};

// Authentication middleware
const requireAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (authHeader !== `Bearer ${AUTH_TOKEN}`) {
        return res.status(401).json({
            success: false,
            massage: "Unauthorized. Invalid or missing token."
        });
    }

    next();
};

// 404 handler for unknown URLs
const notFound = (req, res, next) => {
    const error = new Error(
        `Route not found: ${req.method} ${req.originalUrl}`
    );

    error.status = 404;
    next(error);
};

// Central error handler
const errorHandler = (err, req , res, next) => {
    const statusCode = err.status || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
};

module.exports = {
    logger,
    requireAuth,
    notFound,
    errorHandler
};