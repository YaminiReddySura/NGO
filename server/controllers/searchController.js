const db = require("../config/database");

// Search Users
const searchUsers = (req, res) => {
  const { keyword } = req.query;

  const sql = `
    SELECT *
    FROM users
    WHERE full_name LIKE ?
       OR email LIKE ?
    ORDER BY id DESC
  `;

  db.query(
    sql,
    [`%${keyword}%`, `%${keyword}%`],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.json({
        success: true,
        users: results,
      });
    }
  );
};

// Search Campaigns
const searchCampaigns = (req, res) => {
  const { keyword } = req.query;

  const sql = `
    SELECT *
    FROM campaigns
    WHERE title LIKE ?
       OR category LIKE ?
    ORDER BY id DESC
  `;

  db.query(
    sql,
    [`%${keyword}%`, `%${keyword}%`],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.json({
        success: true,
        campaigns: results,
      });
    }
  );
};

// Search Donations
const searchDonations = (req, res) => {
  const { keyword } = req.query;

  const sql = `
    SELECT
      donations.id,
      users.full_name,
      campaigns.title,
      donations.amount,
      donations.donated_at
    FROM donations
    JOIN users
      ON donations.user_id = users.id
    JOIN campaigns
      ON donations.campaign_id = campaigns.id
    WHERE users.full_name LIKE ?
       OR campaigns.title LIKE ?
    ORDER BY donations.id DESC
  `;

  db.query(
    sql,
    [`%${keyword}%`, `%${keyword}%`],
    (err, results) => {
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
    }
  );
};

module.exports = {
  searchUsers,
  searchCampaigns,
  searchDonations,
};