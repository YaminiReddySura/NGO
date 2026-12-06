const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
} = require("../controllers/adminDashboardController");

// Get Admin Dashboard Statistics
router.get("/", getDashboardStats);

module.exports = router;