const db = require("../config/database");

// Update Campaign
const updateCampaign = (req, res) => {
  const { id } = req.params;

  const {
    title,
    category,
    description,
    goal_amount,
  } = req.body;

  const sql = `
    UPDATE campaigns
    SET
      title = ?,
      category = ?,
      description = ?,
      goal_amount = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      title,
      category,
      description,
      goal_amount,
      id,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.json({
        success: true,
        message: "Campaign updated successfully.",
      });
    }
  );
};

module.exports = {
  updateCampaign,
};