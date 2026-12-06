const db = require("../config/database");

const makeDonation = (req, res) => {
  console.log("Donation request received");
  console.log(req.body);

  const {
    user_id,
    campaign_id,
    donor_name,
    donor_email,
    amount,
    message,
  } = req.body;

  const donationSql = `
    INSERT INTO donations
    (user_id, campaign_id, donor_name, donor_email, amount, message)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    donationSql,
    [
      user_id,
      campaign_id,
      donor_name,
      donor_email,
      amount,
      message,
    ],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      const updateSql = `
        UPDATE campaigns
        SET raised_amount = raised_amount + ?
        WHERE id = ?
      `;

      db.query(updateSql, [amount, campaign_id], (err2) => {
        if (err2) {
          console.log(err2);
          return res.status(500).json({
            success: false,
            message: err2.message,
          });
        }

        res.json({
          success: true,
          message: "Donation Successful",
        });
      });
    }
  );
};

module.exports = {
  makeDonation,
};