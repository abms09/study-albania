import { useEffect, useState } from "react";

import {
  getUniversities,
  saveUniversities,
  getCourses,
  saveCourses,
} from "../utils/storage";

export default function Admin() {
  const [universities, setUniversities] = useState([]);
  const [courses, setCourses] = useState([]);

  const [uniName, setUniName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const [courseName, setCourseName] = useState("");
  const [duration, setDuration] = useState("");
  const [selectedUni, setSelectedUni] = useState("");

  useEffect(() => {
    setUniversities(getUniversities());
    setCourses(getCourses());
  }, []);

  const addUniversity = () => {
    const newUni = {
      id: Date.now(),
      name: uniName,
      location,
      description,
      image:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1",
    };

    const updated = [...universities, newUni];

    setUniversities(updated);
    saveUniversities(updated);

    setUniName("");
    setLocation("");
    setDescription("");
  };

  const deleteUniversity = (id) => {
    const updated = universities.filter(
      (u) => u.id !== id
    );

    setUniversities(updated);
    saveUniversities(updated);
  };

  const addCourse = () => {
    const newCourse = {
      id: Date.now(),
      name: courseName,
      duration,
      university: selectedUni,
    };

    const updated = [...courses, newCourse];

    setCourses(updated);
    saveCourses(updated);

    setCourseName("");
    setDuration("");
  };

  const deleteCourse = (id) => {
    const updated = courses.filter(
      (c) => c.id !== id
    );

    setCourses(updated);
    saveCourses(updated);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <h1 className="text-5xl font-bold mb-10">
        Admin Panel
      </h1>

      {/* UNIVERSITY */}
      <div className="bg-white p-8 rounded-2xl shadow-lg mb-12">
        <h2 className="text-3xl font-bold mb-6">
          Add University
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="University Name"
            value={uniName}
            onChange={(e) =>
              setUniName(e.target.value)
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) =>
              setLocation(e.target.value)
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="border p-3 rounded-xl"
          />
        </div>

        <button
          onClick={addUniversity}
          className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          Add University
        </button>
      </div>

      {/* LIST */}
      <div className="mb-16">
        {universities.map((uni) => (
          <div
            key={uni.id}
            className="flex justify-between items-center bg-white shadow p-4 rounded-xl mb-4"
          >
            <p>{uni.name}</p>

            <button
              onClick={() =>
                deleteUniversity(uni.id)
              }
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* COURSE */}
      <div className="bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold mb-6">
          Add Course
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Course Name"
            value={courseName}
            onChange={(e) =>
              setCourseName(e.target.value)
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Duration"
            value={duration}
            onChange={(e) =>
              setDuration(e.target.value)
            }
            className="border p-3 rounded-xl"
          />

          <select
            value={selectedUni}
            onChange={(e) =>
              setSelectedUni(e.target.value)
            }
            className="border p-3 rounded-xl"
          >
            <option>Select University</option>

            {universities.map((uni) => (
              <option key={uni.id}>
                {uni.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={addCourse}
          className="mt-5 bg-green-600 text-white px-6 py-3 rounded-xl"
        >
          Add Course
        </button>
      </div>

      {/* COURSE LIST */}
      <div className="mt-10">
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex justify-between items-center bg-white shadow p-4 rounded-xl mb-4"
          >
            <div>
              <p className="font-bold">
                {course.name}
              </p>

              <p>{course.university}</p>
            </div>

            <button
              onClick={() =>
                deleteCourse(course.id)
              }
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}