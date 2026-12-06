const express = require("express");

const router = express.Router();

const {
  getAllDonations,
  deleteDonation,
} = require("../controllers/manageDonationsController");

// Get all donations
router.get("/", getAllDonations);

// Delete donation
router.delete("/:id", deleteDonation);

module.exports = router;