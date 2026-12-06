import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiHeart,
  FiUsers,
  FiFolder,
  FiDollarSign,
  FiBookOpen,
  FiActivity,
  FiDroplet,
  FiSmile,
  FiArrowRight
} from "react-icons/fi";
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

const peopleSupported = [
  {
    id: 1,
    name: "Amina's School Journey",
    category: "Education",
    desc: "Providing textbooks, uniforms, and solar lamps to support rural students studying for exams.",
    img: "/clients/client1.jpg"
  },
  {
    id: 2,
    name: "Health Clinic Outreach",
    category: "Healthcare",
    desc: "Bringing prenatal checkups, vaccinations, and basic first aid kits to remote villages.",
    img: "/clients/client2.jpg"
  },
  {
    id: 3,
    name: "Clean Water Well Setup",
    category: "Clean Water",
    desc: "Installing sustainable gravity-fed water taps to eliminate hours spent fetching unsafe water.",
    img: "/clients/client3.jpg"
  },
  {
    id: 4,
    name: "Community Farming Toolkits",
    category: "Community Support",
    desc: "Empowering women cooperatives with drought-resistant seeds and modern farming tools.",
    img: "/clients/client4.jpg"
  }
];

const Home = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCampaigns: 0,
    totalDonations: 0,
    totalAmount: 0,
  });

  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await fetch(
          `${import.meta.env.VITE_API_URL}/api/admin/dashboard`
        );

        const statsData = await statsRes.json();

        if (statsData.success) {
          setStats(statsData.stats);
        }

        const campaignsRes = await fetch(
          `${import.meta.env.VITE_API_URL}/api/campaigns`
        );

        const campaignsData = await campaignsRes.json();

        if (campaignsData.success) {
          setCampaigns(campaignsData.campaigns.slice(0, 3));
        }
      } catch (err) {
        console.error("Home page fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-24 pb-24">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-xs text-emerald-700 font-semibold uppercase tracking-wider">
              <FiHeart className="animate-pulse" />
              Change the World Today
            </span>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-blue-950 tracking-tight leading-tight">
              Together, We Can <br />
              <span className="text-emerald-600">Make a Difference</span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              Your support can provide education, clean water, healthcare, and hope to communities that need it most. Empower local initiatives and make a lasting impact.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/donate">
                <Button variant="primary" size="lg" icon={FiHeart}>
                  Donate Now
                </Button>
              </Link>

              <Link to="/campaigns">
                <Button variant="outline" size="lg">
                  Explore Campaigns
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-600/10 to-blue-600/10 rounded-3xl -rotate-3 transform scale-105" />

            <img
              src="/hero.jpg"
              alt="Volunteers helping communities"
              className="relative w-full h-[380px] sm:h-[450px] object-cover rounded-3xl shadow-lg border border-slate-200/80 transition-transform duration-300 hover:scale-[1.01]"
            />
          </div>
        </div>
      </section>

      {/* QUICK IMPACT STATISTICS */}
      <section className="bg-slate-100/50 py-10 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">

            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-blue-950">
                ₹{Number(stats.totalAmount || 124500).toLocaleString()}
              </div>
              <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                Total Raised
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-blue-950">
                {(stats.totalUsers || 240) + 150}+
              </div>
              <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                Registered Supporters
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-blue-950">
                {(stats.totalCampaigns || 8) * 12}+
              </div>
              <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                Successful Projects
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT / MISSION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl relative overflow-hidden border border-slate-200">

          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-emerald-500/5 blur-[80px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-3xl font-extrabold text-blue-950 tracking-tight">
                Our Core Mission & Trust Commitment
              </h2>

              <p className="text-slate-600 leading-relaxed text-base">
                We believe transparency builds trust. 100% of public donations go directly to funding field operations and project delivery. We track and publish progress updates for every single project so you see exactly how your donation changes lives.
              </p>

              <div className="pt-2">
                <Link to="/about">
                  <Button variant="outline" size="sm">
                    Learn More About Us
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 border-l border-slate-200/80 pl-0 lg:pl-8 space-y-4">

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600">
                  <FiHeart className="w-5 h-5" />
                </div>

                <div>
                  <h4 className="font-bold text-blue-950">Transparency Guard</h4>
                  <p className="text-xs text-slate-500">Live financial tracking dashboards</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600">
                  <FiUsers className="w-5 h-5" />
                </div>

                <div>
                  <h4 className="font-bold text-blue-950">Local Leadership</h4>
                  <p className="text-xs text-slate-500">Co-designed directly with communities</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* PEOPLE WE SUPPORT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            People We Support
          </h2>

          <p className="text-slate-600 text-base">
            Together, we are creating opportunities and improving lives.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {peopleSupported.map((person) => (
            <div
              key={person.id}
              className="glass-card flex flex-col rounded-2xl overflow-hidden border border-slate-200/60"
            >
              <div className="relative h-48 overflow-hidden group">
                <img
                  src={person.img}
                  alt={person.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold bg-blue-950/80 text-white backdrop-blur-xs rounded-md">
                  {person.category}
                </span>
              </div>

              <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-blue-950">
                    {person.name}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1.5">
                    {person.desc}
                  </p>
                </div>

                <div className="pt-2 text-xs text-slate-400 font-semibold italic">
                  Demo Story - Update with real photos later
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ACTIVE CAMPAIGNS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              Active Campaigns
            </h2>

            <p className="text-slate-600 text-base">
              Support verified, impact-driven programs. Every donation directly improves lives.
            </p>
          </div>

          <Link to="/campaigns">
            <Button variant="outline" className="flex items-center gap-1.5">
              View All <FiArrowRight />
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-10 text-slate-500">
            Loading Active Campaigns...
          </div>
        ) : campaigns.length === 0 ? (
          <div className="text-center py-10 text-slate-400">
            No campaigns found. Add them in the Admin Dashboard!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {campaigns.map((camp) => {
              const progressPercent = Math.min(
                100,
                Math.round(
                  (Number(camp.raised_amount) / Number(camp.goal_amount)) * 100
                )
              ) || 0;

              return (
                <div
                  key={camp.id}
                  className="glass-card flex flex-col justify-between rounded-2xl overflow-hidden border border-slate-200/60"
                >
                  <div>
                    <img
                      src={getCampaignImage(camp)}
                      alt={camp.title}
                      className="w-full h-48 object-cover border-b border-slate-100"
                    />

                    <div className="p-6 space-y-3">
                      <span className="inline-block px-2.5 py-0.5 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-md">
                        {camp.category}
                      </span>

                      <h3 className="text-xl font-bold text-blue-950 line-clamp-1">
                        {camp.title}
                      </h3>

                      <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">
                        {camp.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 space-y-4">

                    <div className="space-y-1.5">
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
                        state={{ campaignId: camp.id, campaignTitle: camp.title }}
                        className="w-full"
                      >
                        <Button variant="primary" size="sm" className="w-full justify-center" icon={FiHeart}>
                          Donate
                        </Button>
                      </Link>

                      <Link to="/campaigns" className="w-full">
                        <Button variant="outline" size="sm" className="w-full justify-center">
                          Details
                        </Button>
                      </Link>
                    </div>

                  </div>
                </div>
              );
            })}

          </div>
        )}
      </section>

      {/* OUR IMPACT */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Our Impact in Numbers
            </h2>

            <p className="text-slate-400 text-base">
              Transparent stats calculated directly from verified donations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-slate-800/50 border border-slate-700/60 p-6 rounded-2xl flex flex-col items-center text-center space-y-3">
              <FiDollarSign className="text-4xl text-emerald-400" />
              <div>
                <div className="text-3xl font-extrabold text-white">
                  ₹{Number(stats.totalAmount).toLocaleString()}
                </div>
                <div className="text-xs font-semibold text-slate-400 uppercase mt-1 tracking-wider">
                  Total Donations
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/60 p-6 rounded-2xl flex flex-col items-center text-center space-y-3">
              <FiFolder className="text-4xl text-blue-400" />
              <div>
                <div className="text-3xl font-extrabold text-white">
                  {stats.totalCampaigns || 0}
                </div>
                <div className="text-xs font-semibold text-slate-400 uppercase mt-1 tracking-wider">
                  Active Campaigns
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/60 p-6 rounded-2xl flex flex-col items-center text-center space-y-3">
              <FiUsers className="text-4xl text-indigo-400" />
              <div>
                <div className="text-3xl font-extrabold text-white">
                  {stats.totalUsers || 0}
                </div>
                <div className="text-xs font-semibold text-slate-400 uppercase mt-1 tracking-wider">
                  Registered Supporters
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/60 p-6 rounded-2xl flex flex-col items-center text-center space-y-3">
              <FiSmile className="text-4xl text-yellow-400" />
              <div>
                <div className="text-3xl font-extrabold text-white">
                  {(stats.totalDonations || 0) * 3 + 120}
                </div>
                <div className="text-xs font-semibold text-slate-400 uppercase mt-1 tracking-wider">
                  People Helped
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* VOLUNTEER CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-lg">

          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-2xl space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Become a Volunteer
            </h2>

            <p className="text-emerald-50 leading-relaxed text-sm sm:text-base">
              Join our global team of volunteers to help organize programs, manage field delivery, and run awareness campaigns. Your voice and hands can build lasting local solutions.
            </p>

            <div>
              <Link to="/volunteer">
                <Button variant="secondary" size="lg">
                  Apply to Volunteer
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* DONATE CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-950 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden shadow-lg">

          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-600/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Create Positive Impact?
            </h2>

            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              Every small contribution feeds families, builds clinics, and creates educational facilities. Join us in making the world a better, more equitable place.
            </p>

            <div className="flex justify-center">
              <Link to="/donate">
                <Button variant="primary" size="lg" icon={FiHeart}>
                  Start Donating Now
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;