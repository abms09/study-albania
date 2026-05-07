import { NavLink } from "react-router-dom";
import {
  GraduationCap,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkStyle = ({ isActive }) =>
    `transition duration-300 hover:text-blue-600 ${
      isActive
        ? "text-blue-600 font-semibold"
        : "text-slate-700"
    }`;

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <NavLink
          to="/"
          className="flex items-center gap-3"
        >
          <div className="bg-blue-600 p-2 rounded-2xl shadow-md">
            <GraduationCap
              size={28}
              className="text-white"
            />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-slate-800">
              Study Albania
            </h1>

            <p className="text-xs text-gray-500">
              Education & Opportunities
            </p>
          </div>
        </NavLink>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 text-[15px]">
          <NavLink
            to="/"
            className={navLinkStyle}
          >
            Home
          </NavLink>

          <NavLink
            to="/universities"
            className={navLinkStyle}
          >
            Universities
          </NavLink>

          <NavLink
            to="/courses"
            className={navLinkStyle}
          >
            Courses
          </NavLink>

          <NavLink
            to="/about"
            className={navLinkStyle}
          >
            About
          </NavLink>

          {/* ADMIN BUTTON */}
          <NavLink
            to="/admin"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl shadow-md transition-all duration-300"
          >
            <ShieldCheck size={18} />
            Admin
          </NavLink>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
        >
          {isOpen ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-6 flex flex-col gap-5 shadow-lg">
          <NavLink
            to="/"
            className={navLinkStyle}
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/universities"
            className={navLinkStyle}
            onClick={() => setIsOpen(false)}
          >
            Universities
          </NavLink>

          <NavLink
            to="/courses"
            className={navLinkStyle}
            onClick={() => setIsOpen(false)}
          >
            Courses
          </NavLink>

          <NavLink
            to="/about"
            className={navLinkStyle}
            onClick={() => setIsOpen(false)}
          >
            About
          </NavLink>

          <NavLink
            to="/admin"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition-all duration-300"
          >
            <ShieldCheck size={18} />
            Admin Panel
          </NavLink>
        </div>
      )}
    </nav>
  );
}