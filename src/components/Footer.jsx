import { Link } from "react-router-dom";
import { FiHeart, FiMail, FiPhone, FiMapPin, FiTwitter, FiFacebook, FiInstagram, FiGithub } from "react-icons/fi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-100 border-t border-slate-200 mt-20 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center shadow-sm">
                <FiHeart className="text-white text-sm stroke-[2.5]" />
              </div>
              <span className="font-bold text-lg tracking-tight text-slate-900">HopeLink</span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed">
              Empowering communities and creating sustainable positive change through transparent, impact-driven charity campaigns.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors"><FiTwitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors"><FiFacebook className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors"><FiInstagram className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors"><FiGithub className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-900 font-bold text-sm tracking-wider uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="text-slate-600 hover:text-emerald-600 transition-colors">About Our Mission</Link></li>
              <li><Link to="/campaigns" className="text-slate-600 hover:text-emerald-600 transition-colors">Active Campaigns</Link></li>
              <li><Link to="/volunteer" className="text-slate-600 hover:text-emerald-600 transition-colors">Become a Volunteer</Link></li>
              <li><Link to="/donate" className="text-slate-600 hover:text-emerald-600 transition-colors">Make a Donation</Link></li>
              <li><Link to="/admin/login" className="text-slate-500 hover:text-emerald-600 transition-colors font-semibold border-t border-slate-200/60 pt-2.5 block mt-2.5">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-slate-900 font-bold text-sm tracking-wider uppercase mb-4">Contact Info</h4>
            <ul className="space-y-3.5 text-sm text-slate-500">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="text-emerald-600 w-4 h-4 mt-0.5 shrink-0" />
                <span>123 Hope Boulevard, Suite 500, San Francisco, CA 94103</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="text-emerald-600 w-4 h-4 shrink-0" />
                <span>+1 (555) 019-2834</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail className="text-emerald-600 w-4 h-4 shrink-0" />
                <span>contact@hopelink.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div>
            <h4 className="text-slate-900 font-bold text-sm tracking-wider uppercase mb-4">Newsletter</h4>
            <p className="text-slate-500 text-sm leading-relaxed mb-3">
              Subscribe to receive updates on our active projects and impact reports.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
              <button 
                type="submit" 
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-lg transition-colors border border-transparent"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>&copy; {currentYear} HopeLink. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
