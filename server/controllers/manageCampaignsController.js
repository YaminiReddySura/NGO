const db = require("../config/database");

// Get all campaigns
const getAllCampaigns = (req, res) => {
  db.query(
    "SELECT * FROM campaigns ORDER BY id DESC",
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

// Add campaign
const addCampaign = (req, res) => {
  const { title, category, goal_amount, description } = req.body;

  db.query(
    `INSERT INTO campaigns
    (title, category, goal_amount, description)
    VALUES (?, ?, ?, ?)`,
    [title, category, goal_amount, description],
    (err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.json({
        success: true,
        message: "Campaign added successfully.",
      });
    }
  );
};

// Delete campaign
const deleteCampaign = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM campaigns WHERE id=?",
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
        message: "Campaign deleted successfully.",
      });
    }
  );
};

module.exports = {
  getAllCampaigns,
  addCampaign,
  deleteCampaign,
};