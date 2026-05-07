import {
  Clock3,
  GraduationCap,
  BookOpen,
} from "lucide-react";

export default function CourseCard({ course }) {
  return (
    <div className="group bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-2">
      
      {/* TOP SECTION */}
      <div className="bg-linear-to-r from-blue-600 to-indigo-700 p-6 text-white">
        <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
          <BookOpen size={28} />
        </div>

        <h2 className="text-2xl font-bold leading-snug">
          {course.name}
        </h2>
      </div>

      {/* CONTENT */}
      <div className="p-6 space-y-5">
        
        {/* DURATION */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 p-3 rounded-xl">
            <Clock3
              size={20}
              className="text-blue-600"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Duration
            </p>

            <p className="font-semibold text-slate-800">
              {course.duration}
            </p>
          </div>
        </div>

        {/* UNIVERSITY */}
        <div className="flex items-center gap-3">
          <div className="bg-indigo-100 p-3 rounded-xl">
            <GraduationCap
              size={20}
              className="text-indigo-600"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500">
              University
            </p>

            <p className="font-semibold text-slate-800">
              {course.university}
            </p>
          </div>
        </div>

        {/* BUTTON */}
        <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg">
          View Details
        </button>
      </div>
    </div>
  );
}