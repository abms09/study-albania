import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-300">
      {/* TOP */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">
        
        {/* BRAND */}
        <div>
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-3 rounded-2xl">
              <GraduationCap size={28} className="text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white">
                Study Albania
              </h1>

              <p className="text-sm text-gray-400">
                Your future starts here
              </p>
            </div>
          </div>

          <p className="mt-5 text-gray-400 leading-7">
            Explore top universities, discover courses,
            and begin your academic journey in Albania
            with confidence.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-5">
            Quick Links
          </h2>

          <div className="flex flex-col gap-3">
            <Link
              to="/"
              className="hover:text-blue-400 transition"
            >
              Home
            </Link>

            <Link
              to="/universities"
              className="hover:text-blue-400 transition"
            >
              Universities
            </Link>

            <Link
              to="/courses"
              className="hover:text-blue-400 transition"
            >
              Courses
            </Link>

            <Link
              to="/about"
              className="hover:text-blue-400 transition"
            >
              About
            </Link>

            <Link
              to="/admin"
              className="hover:text-blue-400 transition"
            >
              Admin Panel
            </Link>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-5">
            Contact
          </h2>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-blue-400" />
              <p>info@studyalbania.com</p>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} className="text-blue-400" />
              <p>+355 123 456 789</p>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                size={18}
                className="text-blue-400 mt-1"
              />
              <p>Tirana, Albania</p>
            </div>
          </div>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-5">
            Newsletter
          </h2>

          <p className="text-gray-400 mb-4">
            Get latest updates about universities and
            courses.
          </p>

          <div className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
            />

            <button className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 py-3 rounded-xl font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Study Albania. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <p className="hover:text-blue-400 cursor-pointer transition">
              Privacy Policy
            </p>

            <p className="hover:text-blue-400 cursor-pointer transition">
              Terms & Conditions
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}