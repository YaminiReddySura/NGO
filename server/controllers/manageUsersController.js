const db = require("../config/database");

// Get All Users
const getAllUsers = (req, res) => {
  const sql = `
    SELECT
      id,
      full_name,
      email,
      created_at
    FROM users
    ORDER BY id DESC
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
      users: results,
    });
  });
};

// Delete User
const deleteUser = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM users WHERE id = ?",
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
        message: "User deleted successfully",
      });
    }
  );
};

module.exports = {
  getAllUsers,
  deleteUser,
};