const express = require("express");
const router = express.Router();

const { requireAuth } = require("../middleware");

// Initial expense data
let expenses = [
    {
        id: 1,
        title: "Lunch",
        category: "Food",
        amount: 25000,
        paymentMethod: "Cash",
        date: "2026-11-20"
    },
    {
        id: 2,
        title: "Bus Ticket",
        category: "Transportation",
        amount: 15000,
        paymentMethod: "E-Wallet",
        date: "2026-11-21"
    },
    {
        id: 3,
        title: "coffee",
        category: "Food",
        amount: 18000,
        paymentMethod: "Cash",
        date: "2026-11-22"
    },
    {
        id: 4,
        title: "Internet Package",
        category: "Bills",
        amount: 50000,
        paymentMethod: "Bank Transfer",
        date: "2026-11-23"
    },
    {
        id: 5,
        title: "Notebook",
        category: "Shopping",
        amount: 12000,
        paymentMethod: "E-Wallet",
        date: "2026-11-24"
    }
];

// Generate automatic ID
const generateId = () => {
    return expenses.length > 0
    ? Math.max(...expenses.map(expense => expense.id)) + 1
    : 1;
};

// Validate expense data
const validateExpense = (data) => {
    const requiredFields = [
        "title",
        "category",
        "amount",
        "paymentMethod",
        "date"
    ];

    for (const field of requiredFields) {
        if (
            data[field] === undefined ||
            data[field] === null ||
            data[field] === ""
        ) {
            return `${field} is required`;
        }
    }

    if (
        typeof data.title !== "string" ||
        typeof data.category !== "string" ||
        typeof data.paymentMethod !== "string" ||
        typeof data.date !== "string"
    ) {
        return "Title, category, paymentMethod, and date must be strings";
    }

    if (
        typeof data.amount !== "number" ||
        !Number.isFinite(data.amount) ||
        data.amount <= 0
    ) {
        return "Amount must be a positive number";
    }

    return null;
};

// 1. GET all expenses
router.route("/")
    .get((req, res) => {
        res.status(200).json({
            success: true,
            total: expenses.length,
            data: expenses
        });
    })

    // 2. POST new expense
    .post((req, res) => {
        const validationError = validateExpense(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const newExpense = {
            id: generateId(),
            title: req.body.title.trim(),
            category: req.body.category.trim(),
            amount: req.body.amount,
            paymentMethod: req.body.paymentMethod.trim(),
            date: req.body.date
        };

        expenses.push(newExpense);

        res.status(201).json({
            success: true,
            message: "Expense created successfully",
            data: newExpense
        });
    });

// 3. GET expenses by category
// Optional route: /expenses/category{/:name}
router.get("/category{/:name}", (req, res) => {
    const category = req.params.name;

    if (!category) {
        return res.status(200).json({
            success: true,
            total: expenses.length,
            data: expenses
        });
    }

    const filteredExpenses = expenses.filter(expense => 
        expense.category.toLowerCase() === category.toLowerCase()
    );

    res.status(200).json({
        success: true,
        total: filteredExpenses.length,
        category: category,
        data: filteredExpenses
    });
});

// 4. GET, PUT, DELETE by ID
router.route("/:id")

    .get(async (req, res) => {
        const id = Number(req.params.id);

        const expense = expenses.find(item => item.id === id);

        if (!expense) {
            const error = new Error("Expense not found");
            error.status = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            data: expense
        });
    })

    .put(async (req, res) => {
        const id = Number(req.params.id);

        const expense = expenses.find(item => item.id === id);

        if (!expense) {
            const error = new Error("Expense not found");
            error.status = 404;
            throw error;
        }

        const validationError = validateExpense(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validateError
            });
        }

        expense.title = req.body.title.trim();
        expense.category = req.body.category.trim();
        expense.amount = req.body.amount;
        expense.paymentMethod = req.body.paymentMethod.trim();
        expense.date = req.body.date;

        res.status(200).json({
            success: true,
            message: "Expense updated successfully",
            data: expense
        });
    })

    .delete(requireAuth, async (req, res) => {
        const id = Number(req.params.id);

        const expenseIndex = expenses.findIndex(
            item => item.id === id
        );

        if (expenseIndex === -1) {
            const error = new Error("Expense not found");
            error.status = 404;
            throw error;
        }

        const deletedExpense = expenses.splice(expenseIndex, 1)[0];

        res.status(200).json({
            success: true,
            message: "Expense deleted successfully",
            data: deletedExpense
        });
    });

    module.exports = router;