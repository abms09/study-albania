import { Link } from "react-router-dom";
import { getUniversities } from "../utils/storage";
import UniversityCard from "../components/UniversityCard";

export default function Home() {
  const universities = getUniversities();

  return (
    <div>
<section
  className="relative h-[90vh] flex items-center justify-center text-center text-white"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1467269204594-9661b134dd2b')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/60"></div>

  {/* Content */}
  <div className="relative z-10 px-4">
    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
      Study in Albania
    </h1>

    <p className="mt-6 text-lg md:text-2xl max-w-3xl mx-auto text-gray-200">
      Discover world-class universities, affordable education,
      and an exciting student life in the heart of Europe.
    </p>

    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
      <Link
        to="/universities"
        className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg"
      >
        Explore Universities
      </Link>

      <Link
        to="/courses"
        className="border border-white hover:bg-white hover:text-black transition-all duration-300 px-8 py-4 rounded-2xl text-lg font-semibold"
      >
        View Courses
      </Link>
    </div>
  </div>
</section>

      {/* FEATURED */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold mb-10 text-center">
          Featured Universities
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {universities.map((uni) => (
            <UniversityCard key={uni.id} uni={uni} />
          ))}
        </div>
      </section>
    </div>
  );
}