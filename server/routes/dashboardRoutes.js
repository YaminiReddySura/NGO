const express = require("express");
const router = express.Router();

const { getUserDonations } = require("../controllers/dashboardController");

// Get logged-in user's donation history
router.get("/:userId", getUserDonations);

module.exports = router;