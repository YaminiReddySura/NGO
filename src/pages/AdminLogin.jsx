import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiLock,
  FiEye,
  FiEyeOff,
  FiLogIn,
} from "react-icons/fi";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (data.success) {
        localStorage.setItem(
          "admin",
          JSON.stringify(data.admin)
        );

        alert(data.message);

        navigate("/admin/dashboard");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to connect to server.");
    }
  };

  return (
    <div className="max-w-md mx-auto py-16 px-4">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-8 border border-slate-200/60 shadow-xl bg-white"
      >

        <div className="flex justify-center mb-6">
          <div className="bg-emerald-50 text-emerald-600 p-4 rounded-full border border-emerald-100 shadow-sm">
            <FiLock
              size={32}
            />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-center text-blue-950 mb-8">
          Admin Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 text-blue-950 focus:outline-none transition-all shadow-sm"
            />

          </div>

          <div>

            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Password
            </label>

            <div className="relative">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 text-blue-950 focus:outline-none transition-all shadow-sm"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-600"
              >

                {showPassword ? (
                  <FiEyeOff className="w-5 h-5" />
                ) : (
                  <FiEye className="w-5 h-5" />
                )}

              </button>

            </div>

          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 py-3.5 rounded-xl text-white font-bold flex justify-center items-center gap-2 shadow-md hover:shadow-lg transition-all duration-150 transform hover:-translate-y-[1px]"
          >
            <FiLogIn className="w-5 h-5" />
            Admin Login
          </button>

        </form>

        <div className="mt-8 p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-inner">

          <h3 className="text-emerald-700 font-bold mb-2 text-sm">
            Demo Admin Credentials
          </h3>

          <p className="text-slate-600 text-xs">
            <strong>Email:</strong> admin@ngo.com
          </p>

          <p className="text-slate-600 text-xs mt-1">
            <strong>Password:</strong> admin123
          </p>

        </div>

      </motion.div>

    </div>
  );
};

export default AdminLogin;