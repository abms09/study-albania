import {
  defaultUniversities,
  defaultCourses,
} from "../data/defaultData";

export const getUniversities = () => {
  const data = localStorage.getItem("universities");

  if (!data) {
    localStorage.setItem(
      "universities",
      JSON.stringify(defaultUniversities)
    );

    return defaultUniversities;
  }

  return JSON.parse(data);
};

export const saveUniversities = (data) => {
  localStorage.setItem("universities", JSON.stringify(data));
};

export const getCourses = () => {
  const data = localStorage.getItem("courses");

  if (!data) {
    localStorage.setItem(
      "courses",
      JSON.stringify(defaultCourses)
    );

    return defaultCourses;
  }

  return JSON.parse(data);
};

export const saveCourses = (data) => {
  localStorage.setItem("courses", JSON.stringify(data));
};