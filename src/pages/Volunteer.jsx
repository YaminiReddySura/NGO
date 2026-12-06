import { useState } from "react";
import { motion } from "framer-motion";
import { FiUsers, FiCheckCircle } from "react-icons/fi";

const Volunteer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    skill: "",
    availability: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      city: "",
      skill: "",
      availability: "",
      message: "",
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-extrabold text-blue-950 mb-4">
          Become a Volunteer
        </h1>

        <p className="text-slate-600 text-base">
          Join our mission to make a positive impact in communities.
        </p>
      </motion.div>

      <div className="glass-card rounded-3xl p-8 bg-white border border-slate-200 shadow-sm">

        {submitted && (
          <div className="mb-6 flex items-center gap-2 bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-emerald-800 font-semibold text-sm">
            <FiCheckCircle className="text-emerald-600" />
            Volunteer application submitted successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="block mb-2 text-slate-700 font-semibold text-sm">Full Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white text-slate-800 border border-slate-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label className="block mb-2 text-slate-700 font-semibold text-sm">Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white text-slate-800 border border-slate-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label className="block mb-2 text-slate-700 font-semibold text-sm">Phone</label>
            <input
              type="text"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white text-slate-800 border border-slate-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label className="block mb-2 text-slate-700 font-semibold text-sm">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white text-slate-800 border border-slate-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label className="block mb-2 text-slate-700 font-semibold text-sm">Skills</label>
            <select
              name="skill"
              value={formData.skill}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white text-slate-800 border border-slate-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
            >
              <option value="">Select Skill</option>
              <option>Teaching</option>
              <option>Medical</option>
              <option>Fundraising</option>
              <option>Social Media</option>
              <option>Event Management</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-slate-700 font-semibold text-sm">Availability</label>
            <select
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white text-slate-800 border border-slate-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
            >
              <option value="">Select</option>
              <option>Weekdays</option>
              <option>Weekends</option>
              <option>Both</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2 text-slate-700 font-semibold text-sm">
              Why do you want to volunteer?
            </label>

            <textarea
              rows="4"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white text-slate-800 border border-slate-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
            />
          </div>

          <div className="md:col-span-2">
            <button
              className="w-full bg-emerald-600 hover:bg-emerald-700 py-3.5 rounded-xl text-white font-bold flex justify-center items-center gap-2 transition-colors shadow-sm"
            >
              <FiUsers className="text-lg" />
              Join as Volunteer
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};

export default Volunteer;