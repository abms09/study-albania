import {
  GraduationCap,
  BookOpen,
  Users,
  Globe,
  Award,
  Building2,
} from "lucide-react";

export default function About() {
  return (
    <div className="bg-slate-50">
      
      {/* HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center text-center text-white">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="University"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold">
            About Albania
          </h1>

          <p className="mt-6 text-lg md:text-2xl max-w-3xl mx-auto text-gray-200">
            A growing destination for affordable,
            high-quality education and international
            student opportunities.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT */}
          <div>
            <p className="text-blue-600 font-semibold uppercase tracking-wider">
              Why Study in Albania?
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 leading-tight">
              Build Your Future with Quality European Education
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Albania is becoming one of Europe’s most
              attractive destinations for international
              students. With affordable tuition fees,
              globally recognized universities, and a
              vibrant student lifestyle, Albania offers
              excellent opportunities for higher education.
            </p>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Students can explore diverse programs,
              experience rich culture, and gain access to
              modern academic facilities while enjoying a
              welcoming and safe environment.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"
              alt="Students"
              className="rounded-3xl shadow-2xl h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* CARD */}
          <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 text-center hover:-translate-y-2">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
              <Building2
                size={38}
                className="text-blue-600"
              />
            </div>

            <h2 className="text-5xl font-extrabold text-slate-900">
              15+
            </h2>

            <p className="mt-3 text-lg text-gray-600">
              Universities
            </p>
          </div>

          {/* CARD */}
          <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 text-center hover:-translate-y-2">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-indigo-100 flex items-center justify-center mb-6">
              <BookOpen
                size={38}
                className="text-indigo-600"
              />
            </div>

            <h2 className="text-5xl font-extrabold text-slate-900">
              100+
            </h2>

            <p className="mt-3 text-lg text-gray-600">
              Courses
            </p>
          </div>

          {/* CARD */}
          <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 text-center hover:-translate-y-2">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-green-100 flex items-center justify-center mb-6">
              <Users
                size={38}
                className="text-green-600"
              />
            </div>

            <h2 className="text-5xl font-extrabold text-slate-900">
              50K+
            </h2>

            <p className="mt-3 text-lg text-gray-600">
              Students
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold uppercase tracking-wider">
              Advantages
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4">
              Why Students Choose Albania
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* FEATURE */}
            <div className="bg-slate-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
                <GraduationCap
                  size={30}
                  className="text-blue-600"
                />
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Quality Education
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                Universities provide modern academic
                programs recognized internationally.
              </p>
            </div>

            {/* FEATURE */}
            <div className="bg-slate-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center mb-6">
                <Award
                  size={30}
                  className="text-indigo-600"
                />
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Affordable Costs
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                Tuition fees and living expenses are much
                lower compared to many European countries.
              </p>
            </div>

            {/* FEATURE */}
            <div className="bg-slate-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mb-6">
                <Globe
                  size={30}
                  className="text-green-600"
                />
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Global Opportunities
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                Students gain international exposure and
                opportunities for career growth worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}