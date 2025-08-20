import React from "react";
import CourseCategories from "./CourseCategories";
import CourseLevels from "./CourseLevels";
import CoursesSection from "./CoursesSection";
import Navbar from "../landing/Navbar";
import CoursesPage from "./CoursesPage";
import Footer from "../Footer";

const Courses = () => {
  return (
    <>
    <Navbar/>
    <div>
     
      <CourseCategories/>
      
     
    </div>
    <Footer/>
    </>
  );
};

export default Courses;
