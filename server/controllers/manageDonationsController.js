const db = require("../config/database");

// Get all donations
const getAllDonations = (req, res) => {
  const sql = `
    SELECT
      donations.id,
      users.full_name,
      campaigns.title,
      donations.amount,
      donations.donated_at
    FROM donations
    JOIN users ON donations.user_id = users.id
    JOIN campaigns ON donations.campaign_id = campaigns.id
    ORDER BY donations.id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }

    res.json({
      success: true,
      donations: results,
    });
  });
};

// Delete donation
const deleteDonation = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM donations WHERE id = ?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.json({
        success: true,
        message: "Donation deleted successfully.",
      });
    }
  );
};

module.exports = {
  getAllDonations,
  deleteDonation,
};