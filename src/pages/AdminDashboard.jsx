import { useEffect, useState } from "react";
import {
  FiUsers,
  FiHeart,
  FiFolder,
  FiDollarSign,
  FiLogOut,
} from "react-icons/fi";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCampaigns: 0,
    totalDonations: 0,
    totalAmount: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/admin/dashboard`
      );

      const data = await response.json();

      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin");

    alert("Logged out successfully.");

    navigate("/admin/login");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-slate-700 text-2xl font-bold">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-4xl font-extrabold text-blue-950">
          Admin Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-rose-50 text-rose-600 border border-rose-200/60 hover:bg-rose-100 px-5 py-3 rounded-xl transition flex items-center gap-2 font-bold shadow-sm"
        >
          <FiLogOut className="w-5 h-5" />
          Logout
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-6 border border-slate-200/60 shadow-xl bg-white"
        >
          <FiUsers className="text-4xl text-blue-500 mb-4" />

          <h2 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
            Total Users
          </h2>

          <p className="text-4xl font-extrabold text-blue-950 mt-2">
            {stats.totalUsers}
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-6 border border-slate-200/60 shadow-xl bg-white"
        >
          <FiFolder className="text-4xl text-emerald-600 mb-4" />

          <h2 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
            Total Campaigns
          </h2>

          <p className="text-4xl font-extrabold text-blue-950 mt-2">
            {stats.totalCampaigns}
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-3xl p-6 border border-slate-200/60 shadow-xl bg-white"
        >
          <FiHeart className="text-4xl text-rose-500 mb-4" />

          <h2 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
            Total Donations
          </h2>

          <p className="text-4xl font-extrabold text-blue-950 mt-2">
            {stats.totalDonations}
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-3xl p-6 border border-slate-200/60 shadow-xl bg-white"
        >
          <FiDollarSign className="text-4xl text-amber-500 mb-4" />

          <h2 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
            Total Amount
          </h2>

          <p className="text-4xl font-extrabold text-blue-950 mt-2">
            ₹{Number(stats.totalAmount).toLocaleString()}
          </p>

        </motion.div>

      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-6">

        <Link to="/admin/users">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-150 transform hover:-translate-y-[1px]">
            Manage Users
          </button>
        </Link>

        <Link to="/admin/campaigns">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-150 transform hover:-translate-y-[1px]">
            Manage Campaigns
          </button>
        </Link>

        <Link to="/admin/donations">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-150 transform hover:-translate-y-[1px]">
            Manage Donations
          </button>
        </Link>

      </div>

    </div>
  );
};

export default AdminDashboard;