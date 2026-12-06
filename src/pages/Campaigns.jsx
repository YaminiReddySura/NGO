import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FiHeart, FiX } from "react-icons/fi";
import Button from "../components/Button";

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

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/campaigns");
      const data = await response.json();

      if (data.success) {
        setCampaigns(data.campaigns);
      }
    } catch (error) {
      console.error("Error fetching campaigns:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-slate-800 text-xl font-semibold">
        Loading Campaigns...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">

      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-blue-950">
          Active Campaigns
        </h1>

        <p className="text-slate-600 text-base sm:text-lg">
          Support verified, impact-driven programs. Every donation directly
          improves lives.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {campaigns.map((camp, idx) => {
          const progressPercent = Math.min(
            100,
            Math.round(
              (Number(camp.raised_amount) /
                Number(camp.goal_amount)) *
                100
            )
          ) || 0;

          return (
            <motion.div
              key={camp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: idx * 0.05,
                duration: 0.4,
              }}
              className="glass-card flex flex-col justify-between rounded-2xl overflow-hidden border border-slate-200/60"
            >
              <div>
                <img 
                  src={getCampaignImage(camp)} 
                  alt={camp.title} 
                  className="w-full h-48 object-cover border-b border-slate-100"
                />

                <div className="p-6 space-y-4">
                  <span className="inline-block px-2.5 py-0.5 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-md">
                    {camp.category}
                  </span>

                  <h3 className="text-xl font-bold text-blue-950 line-clamp-1">
                    {camp.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {camp.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-slate-500">Progress</span>
                    <span className="text-emerald-700">{progressPercent}%</span>
                  </div>

                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>                  
                  
                  <div className="flex justify-between items-center text-sm font-bold text-blue-950">
                    <span>
                      ₹{Number(camp.raised_amount).toLocaleString()}
                      <span className="text-xs text-slate-400 font-normal"> raised</span>
                    </span>
                    <span className="text-xs text-slate-400 font-normal">
                      Goal: ₹{Number(camp.goal_amount).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link
                    to="/donate"
                    state={{
                      campaignId: camp.id,
                      campaignTitle: camp.title,
                    }}
                    className="w-full"
                  >
                    <Button
                      variant="primary"
                      className="w-full justify-center"
                      icon={FiHeart}
                      size="sm"
                    >
                      Donate
                    </Button>
                  </Link>

                  <Button
                    variant="outline"
                    className="w-full justify-center"
                    size="sm"
                    onClick={() => setSelectedCampaign(camp)}
                  >
                    Details
                  </Button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {campaigns.length === 0 && (
        <div className="text-center text-slate-500 text-lg mt-16 font-semibold">
          No campaigns available.
        </div>
      )}

      {/* Campaign Details Modal */}
      <AnimatePresence>
        {selectedCampaign && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCampaign(null)}
              className="absolute inset-0 bg-blue-950/40 backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-2xl bg-white border border-slate-200 shadow-xl rounded-3xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <button 
                onClick={() => setSelectedCampaign(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-slate-100 text-slate-700 shadow-sm border border-slate-200 transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto flex-grow">
                <img 
                  src={getCampaignImage(selectedCampaign)} 
                  alt={selectedCampaign.title}
                  className="w-full h-64 object-cover border-b border-slate-150"
                />

                <div className="p-8 space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 text-xs font-bold text-emerald-800 bg-emerald-50 rounded-full border border-emerald-100">
                      {selectedCampaign.category}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Campaign ID: #{selectedCampaign.id}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 leading-tight">
                    {selectedCampaign.title}
                  </h2>

                  <div className="space-y-3">
                    <h4 className="font-bold text-slate-900">Campaign Story</h4>
                    <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                      {selectedCampaign.description}
                    </p>
                  </div>

                  {/* Stats & Progress */}
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-slate-500">Progress Towards Goal</span>
                      <span className="text-emerald-700">
                        {Math.min(
                          100,
                          Math.round(
                            (Number(selectedCampaign.raised_amount) /
                              Number(selectedCampaign.goal_amount)) *
                              100
                          )
                        ) || 0}%
                      </span>
                    </div>

                    <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-600 h-full rounded-full"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.round(
                              (Number(selectedCampaign.raised_amount) /
                                Number(selectedCampaign.goal_amount)) *
                                100
                            )
                          ) || 0}%`
                        }}
                      />
                    </div>

                    <div className="flex justify-between items-center text-sm font-bold text-blue-950">
                      <div>
                        <div className="text-xs text-slate-500 font-normal">Raised Amount</div>
                        <div className="text-lg text-emerald-600">₹{Number(selectedCampaign.raised_amount).toLocaleString()}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-500 font-normal">Goal Target</div>
                        <div className="text-lg text-slate-700">₹{Number(selectedCampaign.goal_amount).toLocaleString()}</div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 pt-2">
                    <Link
                      to="/donate"
                      state={{
                        campaignId: selectedCampaign.id,
                        campaignTitle: selectedCampaign.title,
                      }}
                      className="flex-1"
                      onClick={() => setSelectedCampaign(null)}
                    >
                      <Button variant="primary" className="w-full justify-center py-3.5" icon={FiHeart}>
                        Donate Now
                      </Button>
                    </Link>
                    <Button 
                      variant="outline" 
                      onClick={() => setSelectedCampaign(null)}
                      className="px-6"
                    >
                      Close Details
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Campaigns;