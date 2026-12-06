const db = require("../config/database");

const getUserDonations = (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT
      campaigns.title,
      donations.amount,
      donations.donated_at
    FROM donations
    INNER JOIN campaigns
      ON donations.campaign_id = campaigns.id
    WHERE donations.user_id = ?
    ORDER BY donations.donated_at DESC
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }

    res.json({
      success: true,
      donations: result,
    });
  });
};

module.exports = {
  getUserDonations,
};