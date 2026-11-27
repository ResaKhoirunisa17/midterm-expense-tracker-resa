const express = require("express");
const expenseRoutes = require("./routes/expenses");

const {
    logger,
    notFound,
    errorHandler
} = require("./middleware");

const app = express();
const PORT = 3000;

// Parse incoming JSON requests
app.use(express.json());

// Logger middleware
app.use(logger);

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Personal Expense Tracker API",
        student: "Resa Khoirunisa",
        theme: "Personal Expense Tracker",
        version: "1.0.0"
    });
});

// Mount expense routes
app.use("/expenses", expenseRoutes);

// Named wildcard route
app.get("/files/*path", (req, res) => {
    res.status(200).json({
        message: "Wildcard path received",
        path: req.params.path
    });
});

// 404 handler for unknown URLs
app.use(notFound);

// Error handler must be last
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});