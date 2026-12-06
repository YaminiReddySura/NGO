const bcrypt = require("bcryptjs");
const db = require("../config/database");

const registerUser = async (req, res) => {
  try {
    const { full_name, email, password, phone } = req.body;

    // Check if all required fields are provided
    if (!full_name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields."
      });
    }

    // Check if email already exists
    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, result) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: err.message
          });
        }

        if (result.length > 0) {
          return res.status(400).json({
            success: false,
            message: "Email already registered."
          });
        }

        // Encrypt password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert new user
        db.query(
          "INSERT INTO users (full_name, email, password, phone) VALUES (?, ?, ?, ?)",
          [full_name, email, hashedPassword, phone],
          (err) => {
            if (err) {
              return res.status(500).json({
                success: false,
                message: err.message
              });
            }

            res.status(201).json({
              success: true,
              message: "Registration successful."
            });
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  registerUser,
};