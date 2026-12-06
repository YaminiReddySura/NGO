const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Database Connection
require("./config/database");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const campaignRoutes = require("./routes/campaignRoutes");
const donationRoutes = require("./routes/donationRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const adminRoutes = require("./routes/adminRoutes");
const adminDashboardRoutes = require("./routes/adminDashboardRoutes");
const manageUsersRoutes = require("./routes/manageUsersRoutes");
const manageCampaignsRoutes = require("./routes/manageCampaignsRoutes");
const manageDonationsRoutes = require("./routes/manageDonationsRoutes");
const editCampaignRoutes = require("./routes/editCampaignRoutes");
const searchRoutes = require("./routes/searchRoutes");

// Test Route
app.get("/", (req, res) => {
  res.send("NGO Donation Management Backend Running...");
});

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use("/api/admin", adminRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/admin/users", manageUsersRoutes);
app.use("/api/admin/campaigns", manageCampaignsRoutes);
app.use("/api/admin/donations", manageDonationsRoutes);

// Edit Campaign
app.use("/api/admin/campaign", editCampaignRoutes);

// Search APIs
app.use("/api/search", searchRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("NGO Donation Management Backend Running...");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});