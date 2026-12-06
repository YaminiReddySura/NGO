const express = require("express");
const router = express.Router();

const {
  getAllCampaigns,
  addCampaign,
} = require("../controllers/campaignController");

// Get All Campaigns
router.get("/", getAllCampaigns);

// Add Campaign
router.post("/", addCampaign);

module.exports = router;