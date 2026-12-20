import { Link, NavLink } from "react-router-dom";
import { FaBookOpen, FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
  const { user, logoutUser } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    logoutUser()
      .then(() => {
        toast.success("Logout Successful");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const navClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-bold"
      : "hover:text-blue-600 transition";

  const links = (
    <>
      <NavLink className={navClass} to="/">
        Home
      </NavLink>

      <NavLink className={navClass} to="/books">
        Books
      </NavLink>

      <NavLink className={navClass} to="/dashboard">
        Dashboard
      </NavLink>

      {!user && (
        <>
          <NavLink className={navClass} to="/login">
            Login
          </NavLink>

          <NavLink className={navClass} to="/register">
            Register
          </NavLink>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <FaBookOpen className="text-3xl text-blue-600" />
          <h1 className="text-2xl font-bold">
            Smart Library
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {links}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* User */}
          {user && (
            <>
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-blue-500"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">
                  {user.displayName?.charAt(0)}
                </div>
              )}

              <span className="hidden lg:block font-semibold">
                {user.displayName}
              </span>

              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )}

          {/* Dark Mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-xl"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden flex flex-col gap-5 px-6 pb-5 bg-white"
        >
          {links}

          {user && (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white py-2 rounded-lg"
            >
              Logout
            </button>
          )}
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;