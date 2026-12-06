const express = require("express");
const router = express.Router();

const {
  searchUsers,
  searchCampaigns,
  searchDonations,
} = require("../controllers/searchController");

// Search Users
router.get("/users", searchUsers);

// Search Campaigns
router.get("/campaigns", searchCampaigns);

// Search Donations
router.get("/donations", searchDonations);

module.exports = router;