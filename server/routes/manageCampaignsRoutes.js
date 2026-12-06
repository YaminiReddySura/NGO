const express = require("express");

const router = express.Router();

const {
  getAllCampaigns,
  addCampaign,
  deleteCampaign,
} = require("../controllers/manageCampaignsController");

// Get all campaigns
router.get("/", getAllCampaigns);

// Add campaign
router.post("/", addCampaign);

// Delete campaign
router.delete("/:id", deleteCampaign);

module.exports = router;