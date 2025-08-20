import React from "react";
import Navbar from "../components/landing/Navbar";
import {
  FaRobot,
  FaChalkboardTeacher,
  FaProjectDiagram,
  FaUniversity,
  FaBookOpen,
  FaLightbulb,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import {
  FaTrophy,
  FaHandshake,
  FaCertificate
} from "react-icons/fa";
import { FaUserGraduate,FaIndustry,FaUsers } from "react-icons/fa";
import Footer from "./Footer"
import CoursesSection from "./courses/CoursesSection";
const ISparkVTU = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ✅ Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center pt-24"
        style={{
          backgroundImage: "url('/vtuispark.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="relative z-10 max-w-4xl text-center px-6 text-white">
    <div  className="text-lg md:text-xl text-white mb-8 leading-relaxed drop-shadow-md text-justify">
           
  <span className="bg-black/50 px-2 rounded inline-block text-white">
    <h1> iSpark VTU Innovation Partnership :</h1>
    <p>Building a bridge between academia and industry with modern tech labs,
    real-world projects, and future-ready programs for students.
</p>
  </span>
</div>
<div className="flex flex-wrap justify-center gap-6">
            
<a
  href="/coursessection"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-purple-600 hover:bg-violet-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition transform hover:scale-105"
>
  Explore Courses
</a>
          </div>
        </div>
      </section>

      {/* ✅ About VTU Partnership */}
      <section className="py-20 px-6 max-w-8xl mx-auto text-left">
        <section className="bg-white py-12 px-6">
  <div className="max-w-9xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
    
    {/* ✅ Text Section */}
    <div>
      <h2 className="text-3xl md:text-4xl font-semibold text-indigo-500 mb-6">
        Why Partner with iSpark & VTU?
      </h2>
      <p className="text-gray-600 text-lg md:text-xl max-w-6xl mx-auto mb-6 leading-relaxed text-justify">
  This partnership goes beyond traditional academic collaborations by creating an
  innovation-driven ecosystem within VTU-affiliated institutions. It empowers universities
  to establish advanced technology labs equipped with cutting-edge tools, integrate
  trending skills like AI, Robotics, IoT, Cloud Computing, and Data Science
  into the core curriculum, and enhance the employability of students through experiential
  learning programs. By bridging the gap between academia and industry, this initiative
  ensures students gain practical, job-ready expertisethrough real-world
  projects, startup incubation opportunities, and collaborative research programs with
  industry leaders.
</p>
    </div>
    {/* ✅ Image Section */}
    <div className="flex justify-center">
      <img
        src="/public/E-learningpart.jpg"  // ✅ Replace with your image path
        alt="iSpark VTU Partnership"
        className="rounded-xl shadow-lg w-full max-w-md object-cover"
      />
    </div> 
  </div>
</section>
        {/* ✅ Highlights */}
        <div className="grid md:grid-cols-3 gap-8 text-left">
          <motion.div whileHover={{ scale: 1.05 }} className="bg-indigo-50 rounded-xl shadow-lg p-8">
            <FaRobot className="text-indigo-600 text-4xl mb-4" />
            <h3 className="text-xl font-bold text-indigo-700 mb-3">AI & Robotics Labs</h3>
            <p className="text-gray-700 text-justify">
              Fully equipped labs for Artificial Intelligence, Robotics, IoT, and Cloud Computing.
            </p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-indigo-50 rounded-xl shadow-lg p-8">
            <FaChalkboardTeacher className="text-purple-600 text-4xl mb-4" />
            <h3 className="text-xl font-bold text-indigo-700 mb-3">Industry-Aligned Curriculum</h3>
            <p className="text-gray-700 text-justify">
              Upgrade academic programs with trending technologies for practical learning.
            </p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-indigo-50 rounded-xl shadow-lg p-8">
            <FaProjectDiagram className="text-indigo-600 text-4xl mb-4"/>
            <h3 className="text-xl font-bold text-indigo-700 mb-3">Research & Startups</h3>
            <p className="text-gray-700 text-justify">
              Collaborate on innovative projects, incubation programs, and patents.
            </p>
          </motion.div>
        </div>
      </section>

{/* ✅ Strategic Collaboration */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-8xl mx-auto text-left">
          <h2 className="text-3xl md:text-4xl font-semibold text-indigo-800 mb-6">
            iSpark & VTU: Shaping the Future of Engineering Education
          </h2>
          <p className="text-gray-600 text-lg max-w-8xl mx-auto mb-12 leading-relaxed text-justify">
            iSpark Learning Solutions has recently entered into a significant collaboration with{" "}
            <span className="font-semibold text-indigo-700">Visvesvaraya Technological University (VTU)</span>,
            impacting <strong>204 VTU-affiliated institutions</strong>. This partnership aims to
            revolutionize engineering education by equipping students with{" "}
            <strong>21st-century skills</strong>, cutting-edge technologies, and real-world project
            experience across Karnataka.
          </p>

          {/* ✅ Highlights with Icons */}
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {/* Card 1 */}
            <div className="bg-indigo-50 p-8 rounded-xl shadow hover:shadow-lg transition">
              <div className="flex items-center gap-4 mb-4">
                <FaBookOpen className="text-indigo-700 text-4xl" />
                <h3 className="text-xl font-semibold text-indigo-700">Future-Ready Curriculum</h3>
              </div>
              <p className="text-gray-700 text-justify">
                Integration of Artificial Intelligence, Robotics, IoT, Cloud Computing, and Cybersecurity into core academic programs.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-indigo-50 p-8 rounded-xl shadow hover:shadow-lg transition">
              <div className="flex items-center gap-4 mb-4">
                <FaUniversity className="text-purple-700 text-4xl" />
                <h3 className="text-xl font-semibold text-purple-700">Impact on 204 Institutions</h3>
              </div>
              <p className="text-gray-700 text-justify">
                Establishing advanced technology labs, incubation centers, and research-driven programs across the VTU network.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-indigo-50 p-8 rounded-xl shadow hover:shadow-lg transition">
              <div className="flex items-center gap-4 mb-4">
                <FaLightbulb className="text-pink-700 text-4xl" />
                <h3 className="text-xl font-semibold text-pink-700">Skill Development & Startups</h3>
              </div>
              <p className="text-gray-700 text-justify">
                Driving practical exposure through real-world projects, faculty upskilling, and innovation-based startup ecosystems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Image & Stats */}
      <section className="py-16 bg-gradient-to-r from-white-50 via-white-50 to-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img
            src="/vtuispark.jpg"
            alt="iSpark VTU Lab"
            className="rounded-2xl shadow-lg w-full"
          />
          <div>
            <h3 className="text-3xl font-semibold text-indigo-800 mb-6">
              Building Future-Ready Universities
            </h3>
            <p className="text-gray-700 mb-6">
              Through the VTU partnership, we aim to empower institutions with cutting-edge 
              infrastructure, industry-driven programs, and practical research exposure.
            </p>
            <ul className="space-y-4 text-gray-700 font-medium text-lg">
              <li>✔ 50+ Universities Connected</li>
              <li>✔ 100+ Industry Projects Completed</li>
              <li>✔ 10,000+ Students Impacted</li>
            </ul>
          </div>
        </div>
      </section>

     
    {/* ispark vtu partnership */}
    
    <section className="font-sans text-gray-800 leading-relaxed p-6 bg-gray-100 rounded-lg space-y-16 max-w-[100%] mx-auto">

      {/* ✅ For Students */}
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Image */}
        <div className="w-full md:w-1/3">
          <img
            src="/public/ai-courses.jpg"
            alt="Students in AI Lab"
            className="w-full h-64 object-cover rounded-md shadow-md"
          />
        </div>
        {/* Text */}
        <div className="w-full md:w-2/3">
          <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <FaUserGraduate className="text-indigo-700 text-3xl" />
            For Students
          </h2>
          <h3 className="text-xl font-semibold mb-3 text-gray-700">
            Unlocking Opportunities: How VTU–iSpark CoE Prepares Students for the AI Era
          </h3>
          <p className="text-base mb-4">
            The VTU–iSpark Center of Excellence (CoE) is a transformative platform for students passionate about Robotics and Artificial Intelligence. It focuses on hands-on learning through real-world projects, advanced training sessions, and interactive workshops. Students gain access to state-of-the-art tools and resources that foster creativity and problem-solving skills, preparing them for the rapidly evolving AI-driven world.
          </p>
          <h3 className="text-xl font-semibold mb-3 text-gray-700">
            Your Path to Innovation: Hands-On Learning in Robotics & AI
          </h3>
          <p className="text-base">
            By participating in the CoE, students experience practical exposure that bridges academic knowledge with industry demands. From robotics programming to AI-based applications, every learning module emphasizes innovation, enabling students to design, build, and implement solutions that matter. This approach not only enhances technical proficiency but also boosts confidence in tackling complex technological challenges.
          </p>
        </div>
      </div>

      {/* ✅ For Faculty & Researchers */}
      <div className="flex flex-col md:flex-row-reverse items-center gap-6">
        <div className="w-full md:w-1/3">
          <img
            src="/public/research.jpg"
            alt="Faculty Research"
            className="w-full h-64 object-cover rounded-md shadow-md"
          />
        </div>
        <div className="w-full md:w-2/3">
          <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <FaChalkboardTeacher className="text-indigo-700 text-3xl" />
            For Faculty & Researchers
          </h2>
          <h3 className="text-xl font-semibold mb-3 text-gray-700">
            Driving Research Excellence: Faculty Opportunities at the VTU–iSpark CoE
          </h3>
          <p className="text-base mb-4">
            The partnership opens new horizons for faculty to engage in high-impact research in Robotics and AI. Through collaborative projects, faculty members can explore cutting-edge innovations, contribute to academic publications, and apply for research grants. This initiative empowers educators to become pioneers in shaping the future of technology.
          </p>
          <h3 className="text-xl font-semibold mb-3 text-gray-700">
            From Theory to Practice: Advancing Robotics & AI Education
          </h3>
          <p className="text-base">
            The CoE ensures that curriculum development aligns with the latest industry trends and global standards. Faculty development programs and workshops enable educators to upgrade their knowledge and integrate practical applications into classroom teaching. This synergy between theory and practice enriches the overall learning ecosystem.
          </p>
        </div>
      </div>

      {/* ✅ For Industry Partners */}
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="w-full md:w-1/3">
          <img
            src="/public/industry.jpg"
            alt="Industry Partnership"
            className="w-full h-64 object-cover rounded-md shadow-md"
          />
        </div>
        <div className="w-full md:w-2/3">
          <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <FaIndustry className="text-indigo-700 text-3xl" />
            For Industry Partners
          </h2>
          <h3 className="text-xl font-semibold mb-3 text-gray-700">
            Building the Future Workforce: Collaborating with VTU–iSpark in AI & Robotics
          </h3>
          <p className="text-base mb-4">
            Industry stakeholders gain access to a highly skilled talent pool trained in cutting-edge technologies. Through internships, live projects, and campus collaborations, organizations can tap into innovative minds ready to solve real-world challenges. This partnership ensures that companies get future-ready professionals capable of driving technological progress.
          </p>
          <h3 className="text-xl font-semibold mb-3 text-gray-700">
            Innovation Through Partnership: Industry Collaborations with VTU & iSpark
          </h3>
          <p className="text-base">
            Businesses seeking innovation can collaborate with the CoE for research and development projects, leveraging the academic expertise of VTU and the industry experience of iSpark. Together, these collaborations create groundbreaking solutions and set new benchmarks in Robotics and AI development.
          </p>
        </div>
      </div>

      {/* ✅ For General Public */}
      <div className="flex flex-col md:flex-row-reverse items-center gap-6">
        <div className="w-full md:w-1/3">
          <img
            src="/public/public.jpg"
            alt="AI for Society"
            className="w-full h-64 object-cover rounded-md shadow-md"
          />
        </div>
        <div className="w-full md:w-2/3">
          <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <FaUsers className="text-indigo-700 text-3xl" />
            For General Public
          </h2>
          <h3 className="text-xl font-semibold mb-3 text-gray-700">
            Impact Beyond Campus: How VTU & iSpark Are Powering India’s AI Revolution
          </h3>
          <p className="text-base mb-4">
            The VTU–iSpark partnership is not just an academic milestone—it’s a movement shaping India’s technological landscape. By nurturing innovators and creating practical AI solutions, the CoE addresses critical challenges across healthcare, agriculture, and manufacturing, contributing to economic growth and societal advancement.
          </p>
          <h3 className="text-xl font-semibold mb-3 text-gray-700">
            Empowering Society Through Robotics & AI Education
          </h3>
          <p className="text-base">
            This initiative empowers young minds to become changemakers, equipping them with skills to develop sustainable and intelligent solutions. By fostering a culture of innovation and ethical AI use, the partnership aims to create a better, smarter future for everyone.
          </p>
        </div>
      </div>
    </section>

      {/* ✅ Final CTA */}
      <section className="text-center py-20 bg-white-50 text-gray-800">
        <h2 className="text-4xl font-semibold mb-4 text-indigo-700">
          Ready to Transform Your Campus?
        </h2>
        <p className="text-lg mb-6 text-gray-600">
          Partner with iSpark & VTU to create a future-ready learning ecosystem.
        </p>
        <button
          href="/contact"
          className="bg-indigo-600 hover:bg-indigo-700 text-slate-100 font-semibold px-5 py-3 rounded-3xl shadow-md transition"
        >
          Connect Now
        </button>
      </section>
     <Footer/>
    </div>
  );
};
export default ISparkVTU;