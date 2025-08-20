import React from "react";
import { motion } from "framer-motion";
import Navbar from "../landing/Navbar";
import { FaSchool, FaRobot, FaBrain, FaGraduationCap } from "react-icons/fa";
import { techList } from "../../data/techList";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";
import Footer from "../Footer"

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const CoeLab = () => {
  const features = [
    {
      title: "100% Hands-On Learning",
      img: "/public/coelab-1.jpg",
      desc: "Project-based experiential education in Robotics, AI, IoT, and Coding for all grades.",
    },
    {
      title: "World-Class Infrastructure",
      img: "/public/coelab-3.jpg",
      desc: "Fully equipped labs with MIT-designed kits, AI tools, 3D printers, and computing devices.",
    },
    {
      title: "Teacher Empowerment",
      img: "/public/coelab-4.jpg",
      desc: "Continuous training programs to upskill educators in emerging technologies.",
    },
  ];



  return (
    <>
     <Navbar />
    <div className="max-w-8xl mx-auto px-8 py-14">
      {/* ✅ Hero Section */}
       <br></br>
      <section className="bg-white rounded-2xl shadow-lg p-10 flex flex-col md:flex-row items-center gap-8">
        {/* Left Content */}
        <div className="flex-1">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-700 via-blue-600 to-black bg-clip-text text-transparent"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
          Building Future-Ready Classrooms with iSpark CoE Labs
          </motion.h1>
          <motion.p
            className="text-gray-600 text-lg mb-6"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
          >
            iSpark’s Centre of Excellence (CoE) Labs are state-of-the-art hubs designed
            to equip students with 21st-century skills through hands-on experiential
            learning in AI, Robotics, IoT, Coding, and more.
          </motion.p>
          <motion.button
            href="#contact"
            className="inline-block bg-gradient-to-r from-purple-700 to-blue-600 text-white font-semibold py-3 px-6 rounded-xl shadow hover:scale-105 transition"
            whileHover={{ scale: 1.05 }}
          >
            Partner With Us
          </motion.button>
        </div>

   {/* Right Image */}
<motion.div
  className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4"
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1, delay: 0.5 }}
>
  <img
    src="/public/coehero1.png"
    alt="Lab 1"
    className="rounded-xl shadow-lg hover:scale-105 transition"
  />
  <img
    src="/public/coehero2.jpg"
    alt="Lab 2"
    className="rounded-xl shadow-lg hover:scale-105 transition"
  />
  <img
    src="/public/coehero3.jpeg"
    alt="Lab 3"
    className="rounded-xl shadow-lg hover:scale-105 transition"
  />
  <img
    src="/public/coehero5.jpg"
    alt="Lab 4"
    className="rounded-xl shadow-lg hover:scale-105 transition"
  />
  <img
    src="/public/coehero7.jpg"
    alt="Lab 5"
    className="rounded-xl shadow-lg hover:scale-105 transition"
  />
  <img
    src="/public/coehero6.jpg"
    alt="Lab 6"
    className="rounded-xl shadow-lg hover:scale-105 transition"
  />
</motion.div>
</section>

      {/* ✅ Intro Section */}
      <section className="mt-12 text-center max-w-8xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4 bg-gradient-to-r from-purple-700 via-blue-600 to-black bg-clip-text text-transparent">
          What is iSpark CoE Lab?
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          iSpark’s CoE is a research-driven platform built to nurture creativity,
          critical thinking, problem-solving, and computational skills. We partner with
          schools to create fully integrated facilities where students gain practical
          knowledge in emerging technologies and become future-ready innovators.
        </p>
      </section>

      {/* ✅ Features Section */}
      <section className="mt-16">
        <h2 className="text-3xl font-semibold text-center mb-8 bg-gradient-to-r from-purple-700 via-blue-600 to-black bg-clip-text text-transparent">
          Why Choose iSpark CoE Labs?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition"
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              viewport={{ once: true }}
            >
              <img
                src={feature.img}
                alt={feature.title}
                className="w-full rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ✅ Technologies Section */}
      <section className="mt-16 text-center">
          <h2 className="text-3xl font-semibold text-center mb-8 bg-gradient-to-r from-purple-700 via-blue-600 to-black bg-clip-text text-transparent">
          <span className="text-slate-900">Explore Future</span> <span className="text-purple-500">Technologies</span>
        </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 justify-center">
            {techList.map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 2 }}
                className="relative group p-6 rounded-2xl bg-white/10 backdrop-blur-md shadow-xl border border-gray-200 overflow-hidden"
              >
                <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-700 via-blue-600 to-black opacity-0 group-hover:opacity-100 blur-lg transition duration-500"></span>
                <div className="relative z-10 flex flex-col items-center">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="mb-3"
                  >
                    {tech.icon}
                  </motion.div>
                  <h3 className="text-lg font-semibold gradient-text">{tech.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      {/* ✅ Grades & Curriculum */}
<section className="mt-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-10 shadow-xl">
<h2 className="text-3xl font-semibold text-center mb-8 bg-gradient-to-r from-purple-800 via-blue-700 to-black bg-clip-text text-transparent">
  21st-Century Learning & Career Framework
</h2>

  {/* ✅ Vertical Timeline */}
  <div className="relative max-w-6xl mx-auto">
   
    <ul className="space-y-12">
      {/* ✅ Step 1 */}
      <motion.li className="flex items-center gap-6 md:gap-10" initial="hidden" whileInView="visible" variants={fadeInUp} viewport={{ once: true }}>
        <div className="flex-shrink-0 bg-purple-700 text-white w-12 h-12 flex items-center justify-center rounded-full text-xl font-bold shadow-lg">1</div>
        <div>
          <h3 className="text-xl font-semibold text-purple-700">Grades 1–5: Foundational STEM Learning</h3>
          <p className="text-gray-700 mt-2">Spark curiosity with STEM kits, experiments, and hands-on activities to build logic and problem-solving skills.</p>
        </div>
      </motion.li>

      {/* ✅ Step 2 */}
      <motion.li className="flex items-center gap-6 md:gap-10" initial="hidden" whileInView="visible" variants={fadeInUp} transition={{ delay: 0.2 }} viewport={{ once: true }}>
        <div className="flex-shrink-0 bg-blue-700 text-white w-12 h-12 flex items-center justify-center rounded-full text-xl font-bold shadow-lg">2</div>
        <div>
          <h3 className="text-xl font-semibold text-blue-700">Grades 6–8: Intermediate Tech Skills</h3>
          <p className="text-gray-700 mt-2">Explore Robotics, IoT, and Python coding to enhance computational thinking and real-world application.</p>
        </div>
      </motion.li>

      {/* ✅ Step 3 */}
      <motion.li className="flex items-center gap-6 md:gap-10" initial="hidden" whileInView="visible" variants={fadeInUp} transition={{ delay: 0.4 }} viewport={{ once: true }}>
        <div className="flex-shrink-0 bg-purple-700 text-white w-12 h-12 flex items-center justify-center rounded-full text-xl font-bold shadow-lg">3</div>
        <div>
          <h3 className="text-xl font-semibold text-purple-700">Grades 9–10: Advanced Applications</h3>
          <p className="text-gray-700 mt-2">Dive into AI/ML, 3D Printing, and Embedded Systems with NEP-aligned courses.</p>
        </div>
      </motion.li>

      {/* ✅ Step 4 */}
      <motion.li className="flex items-center gap-6 md:gap-10" initial="hidden" whileInView="visible" variants={fadeInUp} transition={{ delay: 0.6 }} viewport={{ once: true }}>
        <div className="flex-shrink-0 bg-blue-700 text-white w-12 h-12 flex items-center justify-center rounded-full text-xl font-bold shadow-lg">4</div>
        <div>
          <h3 className="text-xl font-semibold text-blue-700">Grades 11–12: Career-Ready Skills</h3>
          <p className="text-gray-700 mt-2">Specialize in Industry 4.0 technologies like Quantum Computing, Robotics, and Advanced AI.</p>
        </div>
      </motion.li>

      {/* ✅ Step 5: VTU E-Learning Platform */}
      <motion.li className="flex items-center gap-6 md:gap-10" initial="hidden" whileInView="visible" variants={fadeInUp} transition={{ delay: 0.8 }} viewport={{ once: true }}>
        <div className="flex-shrink-0 bg-gradient-to-r from-blue-600 to-purple-700 text-white w-12 h-12 flex items-center justify-center rounded-full text-xl font-bold shadow-lg">5</div>
        <div>
          <h3 className="text-xl font-semibold text-purple-800">College & Careers: VTU E-Learning Platform</h3>
          <p className="text-gray-700 mt-2">
            VTU ( Visvesvaraya Technological University) is our flagship e-learning solution for college students & professionals. Learn in-demand technologies like AI, Cloud, Cybersecurity, earn certifications, and access internship & job opportunities.
          </p>
        </div>
      </motion.li>
    </ul>
  </div>

  {/* ✅ CTA */}
  <div className="mt-10 text-center">
    <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-6">
      From school to career, our integrated platform ensures <span className="font-semibold text-purple-700">innovation, industry skills, and placement support</span>.
    </p>
    <motion.button
      href="#vtu"
      className="inline-block bg-gradient-to-r from-purple-700 to-blue-600 text-white font-semibold py-3 px-6 rounded-xl shadow hover:scale-105 transition"
      whileHover={{ scale: 1.05 }}
    >
      Explore VTU E-Learning
    </motion.button>
  </div>
</section>

{/* ✅ Gallery Section */}
<section className="mt-16">
  <h2 className="text-3xl font-semibold text-center mb-6 bg-gradient-to-r from-purple-700 via-blue-600 to-black bg-clip-text text-transparent">
    Our CoE in Action
  </h2>

  <div className="gallery-container grid sm:grid-cols-2 md:grid-cols-4 gap-4">
    {[
      { src: "/coeact.jpg", title: "Discover the Power of Innovation in Schools" },
      { src: "/coeact2.jpg", title: "Transforming Classrooms into Innovation Hubs" },
      { src: "/coeact3.jpg", title: "Creating Smart Classrooms for Next-Gen Learning" },
      { src: "/coeact4.jpg", title: "Hands-On Technology for Young Innovators" },
    ].map((img, index) => (
      <motion.div
        key={index}
        className="gallery-item"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2 }}
      >
        <img src={img.src} alt={img.title} />
        <div className="overlay">
          <div className="overlay-text">{img.title}</div>
        </div>
      </motion.div>
    ))}
  </div>
</section>




{/* ✅ STEM Lab & VTU Section */}
<section className="mt-16">
 <h2 className="text-2xl font-semibold text-center mb-6 bg-gradient-to-r from-purple-700 via-blue-600 to-black bg-clip-text text-transparent">
  <span className="text-gray-900">Our Flagship Offerings:</span> <span className="text-violet-500">STEM Lab & VTU</span>
</h2>


  <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
    {/* ✅ STEM Lab Product Card */}
    <motion.div
      className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-200"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <img
        src="/public/stem.jpg"
        alt="STEM Lab"
        className="w-full h-52 object-cover rounded-xl mb-5"
      />
      <h3 className="text-2xl font-semibold text-purple-700 mb-2 text-justify">
        STEM Lab – Hands-on Learning for Young Innovators
      </h3>
      <p className="text-gray-500 mb-4 text-justify">
        Hands-on Learning for Future Innovators
      </p>
      <p className="text-gray-700 mb-5 leading-relaxed text-justify">
        Our STEM Lab empowers school students from
        Grades 1–8to explore
         Science, Technology, Engineering, and Mathematics
        in a fun, practical way. With
       interactive experiments, robotics kits, and coding programs
        we inspire creativity, logical thinking, and problem-solving—essential skills
        for the innovators of tomorrow.
      </p>
      <ul className="text-gray-800 list-disc pl-5 space-y-2 mb-6 text-justify">
        <li>Interactive STEM Kits & Science Experiments</li>
        <li>Basic Robotics & IoT for Early Learners</li>
        <li>Scratch & Block Coding for Beginners</li>
      </ul>
      <a
        href="#stem"
        className="inline-block bg-gradient-to-r from-purple-700 to-blue-600 text-white font-semibold py-2 px-5 rounded-lg shadow hover:scale-110 transition"
      >
        Explore STEM Lab
      </a>
    </motion.div>

    {/* ✅ VTU Product Card */}
    <motion.div
      className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-200"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <img
        src="/public/VTU.jpg"
        alt="VTU"
        className="w-full h-52 object-cover rounded-xl mb-5"
      />
      <h3 className="text-2xl font-semibold text-blue-700 mb-2 text-justify">
        VTU Integrated with iSpark E-Learning: Bridging Academia & Industry
      </h3>
      <p className="text-gray-500 mb-4 text-justify">
        Transforming Higher Education Through Our E-Learning Ecosystem
      </p>
      <p className="text-gray-700 mb-5 leading-relaxed text-justify">
        VTU (Belagavi), one of India’s top technological universities, has
        collaborated with iSpark to leverage our advanced
        E-Learning Platform. This partnership delivers
         next-generation learning solutions for
        engineering students and faculty, bridging the gap between
         academic curriculum and industry needs.
      </p>
      <p className="text-gray-700 mb-5 leading-relaxed text-justify">
        Our platform, integrated with VTU’s innovation agenda
        provides access to , Machine Learning, IoT, AR/VR, 3D Printing
        and career-focused certifications It helps students
         gain in-demand skills, internships, and job opportunities,
        making them -ready professionals.
      </p>
      <ul className="text-gray-800 list-disc pl-5 space-y-2 mb-6 text-justify">
        <li>Industry 4.0 Skill Development with Real Projects</li>
        <li>University-Backed Certifications & Digital Badges</li>
        <li>Internship & Placement Assistance via iSpark Platform</li>
      </ul>
      <a
        href="#vtu"
        className="inline-block bg-gradient-to-r from-blue-600 to-purple-700 text-white font-semibold py-2 px-5 rounded-lg shadow hover:scale-110 transition"
      >
        Explore VTU E-Learning
      </a>
    </motion.div>
  </div>
</section>





      {/* ✅ CTA Section */}
     <section className="mt-16 text-center bg-white rounded-2xl shadow-lg p-10">
  <h2 className="text-3xl font-semibold mb-4 bg-gradient-to-r from-purple-700 via-blue-600 to-black bg-clip-text text-transparent">
    Ready to Transform Learning with a CoE Lab?
  </h2>
  <p className="text-gray-600 mb-6 max-w-3xl mx-auto">
    Empower your students with cutting-edge technologies and future skills.
    Partner with iSpark to set up an innovative Center of
    Excellence (CoE) that drives STEM education, AI, Robotics,
    and Industry 4.0 learning in your school.
  </p>
  <motion.a
    href="https://www.isparklearning.com/contact"
    className="inline-block bg-gradient-to-r from-purple-800 to-blue-800 text-white font-semibold py-3 px-6 rounded-xl shadow hover:scale-105 transition"
    whileHover={{ scale: 1.05 }}
  >
    Get Started Today
  </motion.a>
</section>
    </div>




{/*Footer Section*/}
<Footer/>
    </>
  );
};

export default CoeLab;