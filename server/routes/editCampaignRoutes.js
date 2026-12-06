const express = require("express");
const router = express.Router();

const {
  updateCampaign,
} = require("../controllers/editCampaignController");

// Update Campaign
router.put("/:id", updateCampaign);

module.exports = router;