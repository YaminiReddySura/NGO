const db = require("../config/database");

// Get All Campaigns
const getAllCampaigns = (req, res) => {
  const sql = "SELECT * FROM campaigns ORDER BY created_at DESC";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }

    res.json({
      success: true,
      campaigns: result,
    });
  });
};

// Add Campaign
const addCampaign = (req, res) => {
  const {
    title,
    category,
    description,
    goal_amount,
    image,
  } = req.body;

  const sql = `
    INSERT INTO campaigns
    (title, category, description, goal_amount, image)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [title, category, description, goal_amount, image],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.json({
        success: true,
        message: "Campaign Added Successfully",
      });
    }
  );
};

module.exports = {
  getAllCampaigns,
  addCampaign,
};