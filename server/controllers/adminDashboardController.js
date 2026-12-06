const db = require("../config/database");

// Get Admin Dashboard Statistics
const getDashboardStats = (req, res) => {

  const stats = {};

  // Total Users
  db.query(
    "SELECT COUNT(*) AS totalUsers FROM users",
    (err, users) => {

      if (err)
        return res.status(500).json({
          success: false,
          message: err.message,
        });

      stats.totalUsers = users[0].totalUsers;

      // Total Campaigns
      db.query(
        "SELECT COUNT(*) AS totalCampaigns FROM campaigns",
        (err, campaigns) => {

          if (err)
            return res.status(500).json({
              success: false,
              message: err.message,
            });

          stats.totalCampaigns =
            campaigns[0].totalCampaigns;

          // Total Donations
          db.query(
            "SELECT COUNT(*) AS totalDonations, IFNULL(SUM(amount),0) AS totalAmount FROM donations",
            (err, donations) => {

              if (err)
                return res.status(500).json({
                  success: false,
                  message: err.message,
                });

              stats.totalDonations =
                donations[0].totalDonations;

              stats.totalAmount =
                donations[0].totalAmount;

              res.json({
                success: true,
                stats,
              });

            }
          );

        }
      );

    }
  );

};

module.exports = {
  getDashboardStats,
};