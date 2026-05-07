import { useState } from "react";
import { Search } from "lucide-react";

import { getCourses } from "../utils/storage";
import CourseCard from "../components/CourseCard";

export default function Courses() {
  const [search, setSearch] = useState("");

  const courses = getCourses();

  // FILTER COURSES
  const filteredCourses = courses.filter((course) =>
    course.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* HEADER */}
  <section className="bg-white border-b border-gray-100 py-12">
  <div className="max-w-5xl mx-auto px-4 text-center">
    
    {/* TITLE */}
    <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
      Courses
    </h1>

    <p className="mt-3 text-gray-500 max-w-2xl mx-auto leading-7">
      Explore professional courses offered by leading
      universities in Albania.
    </p>

    {/* SEARCH BAR */}
    <div className="mt-8 max-w-xl mx-auto relative">
      <Search
        size={18}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        placeholder="Search courses..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full bg-slate-50 border border-gray-200 rounded-2xl py-3.5 pl-14 pr-5 text-slate-800 outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 shadow-sm"
      />
    </div>
  </div>
</section>

      {/* COURSES */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        
        {/* RESULT COUNT */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">
            Available Courses
          </h2>

          <p className="text-gray-500">
            {filteredCourses.length} Courses Found
          </p>
        </div>

        {/* GRID */}
        {filteredCourses.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-lg p-16 text-center">
            <h3 className="text-3xl font-bold text-slate-800">
              No Courses Found
            </h3>

            <p className="mt-4 text-gray-500">
              Try searching with another keyword.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}