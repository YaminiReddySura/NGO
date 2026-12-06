import { motion } from "framer-motion";
import { FiTarget, FiShield, FiHeart, FiEye } from "react-icons/fi";

const values = [
  { title: "Transparency", desc: "We track and publish financial reports for every campaign to guarantee your contributions go exactly where promised.", icon: FiShield },
  { title: "Sustainable Growth", desc: "We focus on building local capacity and infrastructure, ensuring communities thrive long after projects conclude.", icon: FiTarget },
  { title: "Community First", desc: "Our initiatives are co-designed directly with local leaders to target their specific needs.", icon: FiHeart },
  { title: "Long-Term Vision", desc: "We aim for enduring structural improvements rather than temporary relief efforts.", icon: FiEye },
];

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
      
      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-blue-950">
          Who We Are
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          HopeLink is a global humanitarian organization dedicated to breaking the cycle of poverty and lack of basic services.
        </p>
      </div>

      {/* Grid: Narrative */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <div className="space-y-6">
          <h2 className="text-3xl font-extrabold text-blue-950 tracking-tight">Our History & Impact</h2>
          <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
            Founded in 2018, HopeLink began as a localized community project to supply clean drinking water filters to schools in rural Kenya. Within three years, we expanded operations to encompass solar grids, medical clinics, and educational resources in over 12 countries.
          </p>
          <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
            Today, our network connects thousands of monthly donors with vetted field coordinators, applying strict tracking and data-driven reviews to ensure capital efficiency.
          </p>
        </div>
        <div className="glass-panel p-8 rounded-3xl relative overflow-hidden border border-slate-200 bg-white">
          <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-emerald-500/5 blur-[50px] pointer-events-none" />
          <h3 className="text-xl font-extrabold text-emerald-700 mb-4">Our Commitment</h3>
          <blockquote className="text-lg font-medium text-slate-800 italic leading-relaxed">
            "We do not measure success by the amount of capital raised, but by the level of self-sufficiency achieved in the communities we support."
          </blockquote>
          <cite className="block mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">— Sarah Jenkins, Executive Director</cite>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-blue-950 tracking-tight">Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * idx, duration: 0.4 }}
                className="glass-card p-6 rounded-2xl space-y-4 border border-slate-200/60 bg-white"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                <h3 className="text-lg font-bold text-blue-950">{val.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{val.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default About;
