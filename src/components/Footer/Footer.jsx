import { Link } from "react-router-dom";
import {
  FaBookOpen,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <FaBookOpen className="text-3xl text-blue-500" />
              <span className="text-xl font-bold text-white">
                Smart Library
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Discover, borrow, and manage thousands of books with ease.
              Your one-stop destination for knowledge and stories.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="social-link"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-blue-600 text-gray-300 hover:text-white transition"
                  >
                    <Icon size={14} />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-500 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/books" className="hover:text-blue-500 transition">
                  Books
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="hover:text-blue-500 transition"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-blue-500 transition">
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="hover:text-blue-500 transition"
                >
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-3 text-sm">
              {["Novel", "Programming", "Science", "Business", "Self Help"].map(
                (cat) => (
                  <li key={cat}>
                    <Link
                      to="/books"
                      className="hover:text-blue-500 transition"
                    >
                      {cat}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 text-blue-500 shrink-0" />
                <span>123 Library Street, Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-blue-500 shrink-0" />
                <span>+880 1234-567890</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-blue-500 shrink-0" />
                <span>support@smartlibrary.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>© {year} Smart Library. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-blue-500 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
