import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHeart, FiCheckCircle } from "react-icons/fi";

const getCampaignImage = (camp) => {
  if (!camp) return "/education.jpg";
  const image = camp.image ? String(camp.image).trim() : "";
  const title = camp.title ? String(camp.title).toLowerCase() : "";

  if (image === "water.jpg" || title.includes("water")) return "/water.jpg";
  if (image === "education.jpg" || title.includes("education") || title.includes("school") || title.includes("child")) return "/education.jpg";
  if (image === "medical.jpg" || title.includes("medical") || title.includes("health") || title.includes("clinic")) return "/medical.jpg";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }
  if (image) {
    return image.startsWith("/") ? image : `/${image}`;
  }

  return "/education.jpg";
};

const Donate = () => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const [submitted, setSubmitted] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [loadingCampaigns, setLoadingCampaigns] = useState(true);

  const [formData, setFormData] = useState({
    name: user?.full_name || "",
    email: user?.email || "",
    phone: "",
    campaignId: location.state?.campaignId || "",
    campaign: location.state?.campaignTitle || "",
    amount: "",
    message: "",
  });

  useEffect(() => {
    if (user) {
      fetchCampaigns();
    }
  }, []);

  if (!user) {
    return (
      <div className="max-w-md mx-auto py-16 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-8 border border-slate-200/60 shadow-xl bg-white"
        >
          <FiHeart className="w-12 h-12 text-rose-500 fill-current mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-blue-950 mb-3">Sign In to Donate</h2>
          <p className="text-slate-600 mb-6 text-sm">
            Please log in or register an account to make a donation and keep track of your contribution history.
          </p>
          <Link
            to="/login"
            state={{ from: "/donate" }}
            className="block w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-150"
          >
            Go to Login
          </Link>
        </motion.div>
      </div>
    );
  }

  const fetchCampaigns = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/campaigns");
      const data = await response.json();
      if (data.success) {
        setCampaigns(data.campaigns);
        // If no campaign was pre-selected, default to the first one in the list
        if (!location.state?.campaignId && data.campaigns.length > 0) {
          setFormData((prev) => ({
            ...prev,
            campaignId: data.campaigns[0].id,
            campaign: data.campaigns[0].title,
          }));
        }
      }
    } catch (error) {
      console.error("Error fetching campaigns:", error);
    } finally {
      setLoadingCampaigns(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSelectCampaign = (id, title) => {
    setFormData((prev) => ({
      ...prev,
      campaignId: id,
      campaign: title,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/donations",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: user.id,
            campaign_id: formData.campaignId,
            donor_name: formData.name,
            donor_email: formData.email,
            amount: formData.amount,
            message: formData.message,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);

        // Keep current selected campaign
        setFormData((prev) => ({
          ...prev,
          amount: "",
          message: "",
        }));

        setTimeout(() => {
          setSubmitted(false);
        }, 3000);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to save donation.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold text-blue-950 mb-4">
          Make a Donation
        </h1>

        <p className="text-slate-600 max-w-xl mx-auto leading-relaxed">
          Every contribution helps us provide education,
          healthcare, clean drinking water, and hope to
          communities in need.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Campaigns List */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-2xl font-bold text-blue-950">Select a Campaign to Support</h2>

          {loadingCampaigns ? (
            <div className="p-8 text-center text-slate-500 font-semibold bg-white rounded-3xl border border-slate-200/60 shadow-md">
              Loading active campaigns...
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {campaigns.map((camp) => {
                const isSelected = String(camp.id) === String(formData.campaignId);
                const progress = camp.goal_amount > 0 ? (camp.raised_amount / camp.goal_amount) * 100 : 0;
                return (
                  <div
                    key={camp.id}
                    onClick={() => handleSelectCampaign(camp.id, camp.title)}
                    className={`cursor-pointer rounded-3xl overflow-hidden border transition-all flex flex-col bg-white shadow-sm h-[320px] ${
                      isSelected
                        ? "border-emerald-500 ring-2 ring-emerald-500/20 shadow-md"
                        : "border-slate-200/60 hover:border-emerald-300 hover:shadow-md"
                    }`}
                  >
                    <div className="h-32 overflow-hidden relative">
                      <img
                        src={getCampaignImage(camp)}
                        alt={camp.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-bold shadow-sm">
                        {camp.category}
                      </span>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-blue-950 text-sm line-clamp-1 mb-1" title={camp.title}>
                          {camp.title}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                          {camp.description}
                        </p>
                      </div>

                      <div>
                        {/* Progress Bar */}
                        <div className="w-full bg-slate-100 rounded-full h-1.5 mb-2 overflow-hidden">
                          <div
                            className="bg-emerald-500 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${Math.min(100, progress)}%` }}
                          />
                        </div>
                        <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                          <span>Raised: ₹{Number(camp.raised_amount).toLocaleString()}</span>
                          <span>Goal: ₹{Number(camp.goal_amount).toLocaleString()}</span>
                        </div>
                        <div className="text-xs font-bold text-emerald-600 mt-3 text-right">
                          {isSelected ? "✓ Selected" : "Select Campaign"}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Donation Form */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-3xl p-8 border border-slate-200/60 shadow-xl bg-white sticky top-6"
          >
            {submitted && (
              <div className="mb-6 flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-800 font-semibold shadow-sm">
                <FiCheckCircle className="w-5 h-5 text-emerald-600 animate-bounce" />
                Donation Successful! Thank you for your support.
              </div>
            )}

            <h2 className="text-2xl font-bold text-blue-950 mb-6">Enter Details</h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div>
                <label className="block mb-1.5 text-sm font-semibold text-slate-700">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 p-3 text-blue-950 focus:outline-none transition-all shadow-sm"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-sm font-semibold text-slate-700">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 p-3 text-blue-950 focus:outline-none transition-all shadow-sm"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-sm font-semibold text-slate-700">
                  Phone Number
                </label>

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 p-3 text-blue-950 focus:outline-none transition-all shadow-sm"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-sm font-semibold text-slate-700">
                  Selected Campaign
                </label>

                <div className="w-full rounded-xl bg-emerald-50/50 border border-emerald-100 p-3.5 text-emerald-950 font-bold shadow-sm flex items-center gap-2">
                  <FiHeart className="text-emerald-600 fill-current w-4 h-4 shrink-0" />
                  <span className="truncate">{formData.campaign || "Select a campaign from the list"}</span>
                </div>
              </div>

              <div>
                <label className="block mb-1.5 text-sm font-semibold text-slate-700">
                  Donation Amount (INR)
                </label>

                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  min="1"
                  placeholder="e.g. 1000"
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 p-3 text-blue-950 focus:outline-none transition-all shadow-sm font-bold text-lg"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-sm font-semibold text-slate-700">
                  Message (Optional)
                </label>

                <textarea
                  rows="3"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Leave a message with your donation..."
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 p-3 text-blue-950 focus:outline-none transition-all shadow-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl py-4 text-white font-bold flex justify-center items-center gap-2 shadow-md hover:shadow-lg transition-all duration-150 transform hover:-translate-y-[1px]"
              >
                <FiHeart className="w-5 h-5 fill-current" />
                Donate Now
              </button>

            </form>

          </motion.div>
        </div>
      </div>

    </div>
  );
};

export default Donate;