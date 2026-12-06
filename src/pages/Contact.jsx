import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiCheckCircle } from "react-icons/fi";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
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
      subject: "",
      message: "",
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold text-blue-950 mb-4">
          Contact Us
        </h1>

        <p className="text-slate-600 text-base">
          We'd love to hear from you. Feel free to contact our NGO anytime.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Contact Information */}
        <div className="glass-card rounded-3xl p-8 bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold text-blue-950 mb-8">
              Get In Touch
            </h2>

            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 shadow-sm">
                  <FiMapPin className="text-2xl" />
                </div>
                <div>
                  <h4 className="text-blue-950 font-bold">Address</h4>
                  <p className="text-slate-600 text-sm">
                    123 Hope Street, Hyderabad, India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 shadow-sm">
                  <FiPhone className="text-2xl" />
                </div>
                <div>
                  <h4 className="text-blue-950 font-bold">Phone</h4>
                  <p className="text-slate-600 text-sm">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 shadow-sm">
                  <FiMail className="text-2xl" />
                </div>
                <div>
                  <h4 className="text-blue-950 font-bold">Email</h4>
                  <p className="text-slate-600 text-sm">
                    support@hopelink.org
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 p-4 bg-blue-50 border border-blue-100 rounded-2xl text-xs text-blue-900 leading-relaxed">
            Our support desk is open Monday to Friday, 9:00 AM to 6:00 PM IST. We strive to reply to all queries within 24 hours.
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-card rounded-3xl p-8 bg-white border border-slate-200 shadow-sm">
          {submitted && (
            <div className="mb-6 flex items-center gap-2 bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-emerald-800 font-semibold text-sm">
              <FiCheckCircle className="text-emerald-600" />
              Message sent successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-slate-700 font-semibold text-sm mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 rounded-xl bg-white border border-slate-300 text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold text-sm mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-xl bg-white border border-slate-300 text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold text-sm mb-2">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full p-3 rounded-xl bg-white border border-slate-300 text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold text-sm mb-2">
                Message
              </label>
              <textarea
                rows="4"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3 rounded-xl bg-white border border-slate-300 text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 transition-colors py-3.5 rounded-xl text-white font-bold shadow-sm"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>

    </div>
  );
};

export default Contact;