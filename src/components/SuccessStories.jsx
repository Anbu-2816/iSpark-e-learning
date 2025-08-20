 import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay} from "swiper/modules";
import { motion } from "framer-motion";
import {
  FaBrain,
  FaChalkboardTeacher,
  FaLightbulb,
  FaRobot,
  FaAward,
  FaFacebook,
  FaLinkedin,
  FaInstagram,
  FaHandsHelping ,
  FaUserGraduate
} from "react-icons/fa";
import { FaXTwitter, FaYoutube } from "react-icons/fa6";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import Navbar from "./landing/Navbar";
import Footer from "./Footer"

 // ✅ Use your actual Navbar

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./swiper-custom.css";


// ✅ Success Stories Data
const successStories = [
  {
    name: "Krithvik",
    grade: "IX B",
    school: "St.Joseph Global Senior Secondary School",
    image: "/KRITHVIK.jpg",
    message:
      "As I continue to navigate the exciting world of technology, I am eager to see how my skills and knowledge will contribute to the advancements that lie ahead.",
  },
  {
    name: "Shika",
    grade: "VIII",
    school: "St.Joseph Global Senior Secondary School",
    image: "/Shika.jpeg",
    message:
      "iSpark allows me to transform my creative ideas into tangible objects, fostering hands-on learning and innovation.",
  },
  {
    name: "Divya",
    grade: "X",
    school: "St.Joseph Global Senior Secondary School",
    image: "/Divya.jpeg",
    message:
      "iSpark allows me to engage in hands-on, creative learning experiences that combine robotics and programming.",
  },
  {
    name: "Yukesh Raj",
    grade: "VI A",
    school: "St.Joseph Global Senior Secondary School",
    image: "/yukesh.jpeg",
    message:
      "iSpark opens doors to a world of hands-on learning, problem-solving, and innovation.",
  },
  {
    name: "Jasin",
    grade: "VI C",
    school: "St.Joseph Global Senior Secondary School",
    image: "/jasin.jpg",
    message:
      "My exploration with technology has been a journey of empowerment, where I've learned to adapt to the ever-evolving digital landscape.",
  },
  {
    name: "Sanjay",
    grade: "IX B",
    school: "St.Joseph Global Senior Secondary School",
    image: "/sanjay.jpg",
    message:
      "Through technology, I've come to understand its power to connect, create, and solve real-world problems.",
  },
];

// ✅ Highlights Data
const highlights = [
  {
    icon: <FaBrain className="text-indigo-600 text-4xl" />,
    title: "21st-Century Skills Development",
    description:
      "Empowering students with critical thinking, creativity, computational thinking, and problem-solving skills to excel in the digital era.",
  },
  {
    icon: <FaChalkboardTeacher className="text-purple-600 text-4xl" />,
    title: "Aligned with NEP 2020",
    description:
      "Our approach is fully aligned with the National Education Policy 2020, ensuring holistic and futuristic learning models.",
  },
  {
    icon: <FaLightbulb className="text-yellow-500 text-4xl" />,
    title: "Innovation & Hands-on Learning",
    description:
      "Interactive workshops and real-world projects nurture practical understanding, encouraging students to become creators, not just consumers.",
  },
  {
    icon: <FaRobot className="text-blue-600 text-4xl" />,
    title: "AI-Powered Learning Tools",
    description:
      "With our iSmart Humanoid AI Teacher, we deliver personalized, adaptive learning experiences, making classrooms more engaging and tech-driven.",
  },
  {
    icon: <FaAward className="text-green-600 text-4xl" />,
    title: "Recognized as a Rising Startup",
    description:
      "Acknowledged as one of Chennai’s top rising startups in 2022, proving our dedication to revolutionizing education through innovation.",
  },
];

const AboutAndStories = () => {
  return (
    <>
      {/* ✅ Navbar */}
      <Navbar />

      {/* ✅ About Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-8xl mx-auto">
          {/* About iSpark */}
    
<div className="flex flex-col md:flex-row items-center justify-between mb-16 max-w-6xl mx-auto gap-8">
  {/* Text Section */}
  <div className="md:w-1/2 text-center md:text-left">
    <motion.h2
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-4xl font-semibold text-indigo-800 mb-4"
    >
      About iSpark Learning Solutions
    </motion.h2>
    <p className="text-gray-700 text-lg leading-relaxed">
      iSpark Learning Solutions is transforming education by fostering{" "}
      <span className="font-semibold text-indigo-600">
        innovation, creativity, and problem-solving
      </span>
      . We bridge the gap between traditional education and future-ready
      skills through{" "}
      <span className="text-purple-600 font-semibold">
        online and blended programs
      </span>
      , preparing students for an AI-driven world.
    </p>
  </div>

  {/* Image Section */}
<div className="md:w-1/2 flex flex-col items-center text-center">
  {/* Image */}
  <motion.img
    src="/success.jpg" 
    alt="About iSpark"
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8 }}
    className="rounded-2xl shadow-lg max-w-full md:max-w-md mb-6"
  />
</div>
</div>
          {/* ✅ Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-indigo-700 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>


{/*Robotics and AI with VTU and iSpark*/}

          {/* ✅ Success Stories */}
          <div className="text-center mb-12">
<section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-16 px-6">
  <div className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row items-center gap-8">
  {/* Image Section */}
  <div className="md:w-1/2 flex justify-center">
    <img
      src="/public/successjourney.jpg" // ✅ Replace with your image path
      alt="iSpark Learning"
      className="rounded-3xl shadow-lg max-w-full md:max-w-md"
    />
  </div>

  {/* Text Section */}
  <div className="md:w-1/2 text-center md:text-left">
    <h2 className="text-3xl md:text-2xl font-semibold text-indigo-900 mb-4">
      iSpark Learning Solutions:{" "}
      <span className="text-purple-600">
        A Journey of Success in Transforming Education
      </span>
    </h2>
    <p className="text-gray-700 text-lg leading-relaxed max-w-xl">
      iSpark Learning Solutions, based in Chennai, India, is dedicated to equipping school students with
      essential{" "}
      <span className="text-purple-600">21st-century skills</span> such as innovation, creativity, problem-solving, and critical thinking —
      preparing them for success in the digital era.
    </p>
  </div>
</div>


  {/* Grid Layout */}
  <div className="grid md:grid-cols-2 gap-10 max-w-7xl mx-auto">
    
    {/* Card 1 */}
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
      <h3 className="text-xl font-semibold text-indigo-800 mb-3">📜 From Legacy to Innovation</h3>
      <p className="text-gray-600">
        Founded on January 7, 2020, iSpark carries forward the 
         91-year legacy of its parent company, TCM Ltd, which was established in 1943 by 
        Nobel laureate Dr. Sir CV Raman.
      </p>
    </div>

    {/* Card 2 */}
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
      <h3 className="text-xl font-semibold text-indigo-800 mb-3">💡 Redefining Classrooms with Technology</h3>
      <p className="text-gray-600">
        iSpark integrates advanced technology into education through initiatives such as:
        <br/>✔ iSmart Humanoid AI Teacher Robot – providing multilingual lessons, personalized learning, and real-time assessments at Oxford Matriculation Higher Secondary School.
        <br/>✔ Centre of Excellence (CoE) Lab – STEM-focused labs equipped with LEGO kits, 3D printers, and digital tools for hands-on learning.
      </p>
    </div>

    {/* Card 3 */}
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
      <h3 className="text-xl font-semibold text-indigo-800 mb-3">🚀 Empowering Students Through Innovation</h3>
      <p className="text-gray-600">
        iSpark's project-based learning approach nurtures creativity and technical skills.
        For example, a 7th-grade student built a "Blind Glass" using an IR sensor — 
        showcasing real-world problem-solving capabilities.
      </p>
    </div>

    {/* Card 4 */}
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
      <h3 className="text-xl font-semibold text-indigo-800 mb-3">🌍 Bridging the Digital & Economic Divide</h3>
      <p className="text-gray-600">
        iSpark makes STEM education accessible and affordable across India. 
        Its curriculum aligns with the NEP 2020, emphasizing practical and project-based learning 
        to equip students with essential skills for the future.
      </p>
    </div>
  </div>
</section>
</div>


          {/* ✅ Swiper Carousel */}
         <div>
          <h1 style={{textAlign:"center", fontSize:"40px", color:"darkblue"}}>
            Reflections from Students
          </h1>
          <p style={{textAlign:"center"}}>Students opinions provide valuable insights into educational experiences, informing improvements and fostering a more engaging learning environment for all.
</p>
</div>
<br></br>

<Swiper
  modules={[Navigation, Pagination, Autoplay]}
  spaceBetween={30}
  slidesPerView={3}
  navigation
  pagination={{ clickable: true }}
  autoplay={{ delay: 3500 }}
  loop={true}
  breakpoints={{
    320: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}
  className="pb-12"
>
  {successStories.map((story, index) => (
    <SwiperSlide key={index}>
      <motion.div
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.3 }}
        className="relative rounded-2xl shadow-md hover:shadow-xl p-6 flex flex-col items-center text-center h-96 border border-gray-100 dark:border-gray-700 overflow-hidden bg-white dark:bg-black transition-colors duration-300"
      >
        {/* Top gradient bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

        {/* Profile image */}
        <motion.img
          whileHover={{ rotate: 2, scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 200 }}
          src={story.image}
          alt={story.name}
          className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-black shadow-lg mt-6 mb-4"
        />

        {/* Name */}
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">
          {story.name}
        </h3>

        {/* Grade & school */}
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Grade {story.grade} • {story.school}
        </p>

        {/* Testimonial */}
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed px-3 italic">
          “{story.message}”
        </p>

        {/* Subtle bottom fade effect */}
        <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-white dark:from-black to-transparent pointer-events-none" />
      </motion.div>
    </SwiperSlide>
  ))}
</Swiper>

<br></br>
          {/* ✅ Call to Action */}
          <div className="text-center mt-12">
            <a
              href="/contact"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-full shadow-md transition"
            >
              Join the Next Success Story
            </a>
          </div>  
        </div>
      </section>

<br></br>
{/*Contact info*/}
<section id="contact" className="bg-gradient-to-r from-gray-100 to-blue-50 py-10 px-6 rounded-xl shadow-md max-w-6xl mx-auto">
   
  <h2 className="text-3xl font-semibold text-center text-indigo-700 mb-8">
    Contact Us
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-7 text-center">
    
    {/* Address */}
    <div className="flex flex-col items-center">
      <FaMapMarkerAlt
        className="text-4xl mb-4"
        style={{
          background: "linear-gradient(45deg, violet, blue)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent", // ✅ Required
          display: "inline-block" // ✅ Required
        }}
      />
      <h3 className="text-lg font-semibold text-violet-900 mb-2">
        Chennai Office
      </h3>
      <p className="text-gray-700 text-sm">
        53/10, Soundarya Colony,
        <br />
        Anna Nagar West Extension,
        <br />
        Chennai, Tamil Nadu 600101
      </p>
    </div>

    {/* Email */}
    <div className="flex flex-col items-center">
      <FaEnvelope
        className="text-4xl mb-4"
        style={{
          background: "linear-gradient(45deg, blue, black)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          display: "inline-block"
        }}
      />
      <h3 className="text-lg font-semibold text-violet-900 mb-2">Email Us</h3>
      <a
        href="mailto:info@isparklearning.com"
        className="text-indigo-700 hover:text-violet-600 transition font-medium"
      >
        info@isparklearning.com
      </a>
    </div>

    {/* Phone */}
    <div className="flex flex-col items-center">
      <FaPhoneAlt
        className="text-4xl mb-4"
        style={{
          background: "linear-gradient(45deg, black, violet)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          display: "inline-block"
        }}
      />
      <h3 className="text-lg font-semibold text-violet-900 mb-2">Call Us</h3>
      <p className="text-gray-700 font-medium">+91 9176132300</p>
      <p className="text-gray-700 font-medium">+91 6381581239</p>
    </div>

  </div>
</section>
<br></br>
      {/* ✅ Footer */}
     <Footer/>
    </>
  );
};

export default AboutAndStories;