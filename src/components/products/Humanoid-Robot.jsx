import React, { useState } from "react";
import {motion} from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import {
  FaSchool,
  FaRobot,
  FaStar,
  FaSmile,
  FaPlay,
  FaMicrophone,
  FaLanguage,
  FaUserCheck,
  FaChartLine,
  FaChalkboardTeacher,
  FaPenFancy,
  FaGraduationCap,
  FaWalking,
  FaHeartbeat,
  FaCogs,
  FaCheckCircle,
  FaDollarSign,
  FaUserGraduate,
  FaGlobe,
  FaRegClock,
  FaSyncAlt,
  FaComments,
} from "react-icons/fa";
import "./Humanoid-Robot.css";
import Navbar from "../landing/Navbar";
import Footer from "../Footer"

/* ----------------------------------
 * Static Data
 * ---------------------------------- */
const infoData = [
  { title: "Developed By", value: "iSpark" },
  { title: "Launch Year", value: "2024" },
  { title: "Target Audience", value: "Students, Teachers, Institutions" },
  { title: "Location", value: "Chennai" },
];

const counterStats = [
  { icon: <FaSchool />, count: "10+", label: "Benefited Schools" },
  { icon: <FaRobot />, count: "10+", label: "Robots Deployed" },
  { icon: <FaStar />, count: "11+", label: "5 Star Reviews" },
  { icon: <FaSmile />, count: "9+", label: "Happy Customers" },
];

const featuresData = [
  { Icon: FaMicrophone, title: "Voice Interaction", desc: "Real-time responses to student queries." },
  { Icon: FaLanguage, title: "Multi-Language Support", desc: "Communicates in up to 20 languages." },
  { Icon: FaUserCheck, title: "Facial Recognition", desc: "Automates attendance with precision." },
  { Icon: FaChartLine, title: "Adaptive Learning", desc: "Personalized teaching strategies." },
  { Icon: FaChalkboardTeacher, title: "Classroom Supervision", desc: "Ensures a smooth learning environment." },
  { Icon: FaPenFancy, title: "Content Creation", desc: "Generates text, images & audio resources." },
  { Icon: FaGraduationCap, title: "Exam Coaching", desc: "NEET, JEE & more with AI guidance." },
  { Icon: FaWalking, title: "Mobility & Interaction", desc: "Moves & engages dynamically." },
  { Icon: FaHeartbeat, title: "Health Monitoring", desc: "Tracks student well-being." },
  { Icon: FaCogs, title: "Task Automation", desc: "Streamlines routine tasks." },
];

const advantagesData = [
  { Icon: FaCheckCircle, title: "Efficient Operations", desc: "Integrates seamlessly with school systems." },
  { Icon: FaStar, title: "Enhanced Reputation", desc: "Showcases innovation to attract students." },
  { Icon: FaDollarSign, title: "Cost-Effective", desc: "Reduces staff load & saves resources." },
  { Icon: FaUserGraduate, title: "Personalized Learning", desc: "Tailored lessons for every learner." },
  { Icon: FaRegClock, title: "24/7 Availability", desc: "Learning beyond classroom hours." },
  { Icon: FaSyncAlt, title: "Instant Feedback", desc: "Faster assessments & reports." },
  { Icon: FaGlobe, title: "Language Support", desc: "Breaks language barriers easily." },
  { Icon: FaComments, title: "Interactive Learning", desc: "Engages students effectively." },
];

/* Animation Variants */
const featureCardVariants = {
  initial: { opacity: 0, y: 20 },
  inView: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.4 } }),
  hover: { scale: 1.05 },
};

const featureIconVariants = {
  hover: { scale: 1.2, rotate: [0, -10, 10, -5, 5, 0], transition: { duration: 0.5 } },
};

/* Component */
const HumanoidRobot = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="humanoid-container">

      <Navbar />

      {/* Hero Section */}

      
      
  <section className="hero-background">
    <motion.div
      className="hero-content"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="page-title">
        iSmart -Innovating Education
      </h1>
     <p className="sub-text">
  Smart Enhance learning with iSpark's <strong>AI Teacher Robot</strong> — a revolutionary step in education.
  It brings <strong>personalized learning</strong> to every student, ensuring adaptive and interactive experiences.
  Our robot empowers educators by handling <strong>smart classroom automation</strong>, reducing manual tasks.
  Prepare learners for the future with <strong>AI-driven, immersive education</strong> designed for the 21st century.
</p>

      <div className="hero-buttons">
        
      </div>
    </motion.div>

    {/* Hero Images Section */}
    <div className="hero-images">
      <div className="main-image">
        <img src="/ismart-7.jpg" alt="iSmart Main" />
      </div>
      <div className="image-cards">
        <div className="card">
          <img src="/public/ismart-1.jpg" alt="Feature 1" />
         <p><strong style={{ color: '#7c3aed' }}>AI-Powered Learning</strong></p>

        </div>
        <div className="card">
          <img src="/public/ismart10.jpg" alt="Feature 2" />
          <p><strong style={{color:'#7c3aed'}}>Future-Ready Skills</strong></p>
        </div>
        <div className="card">
          <img src="/public/ismart-3.jpg" alt="Feature 3" />
          <p><strong style={{color:'#7c3aed'}}>Smart Classroom Automation</strong></p>
        </div>
      </div>
    </div>
  </section>

      {/* Info Boxes */}
      <section className="project-info">
        {infoData.map((info, i) => (
          <motion.div className="info-box" key={info.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}>
            <h4>{info.title}</h4>
            <p>{info.value}</p>
          </motion.div>
        ))}
      </section>

    {/* Introduction */}
<section className="introduction">
 <h3>
 <strong>Introduction to the</strong>  <strong style={{ color: "#7c3aed" }}>Humanoid AI Teacher Robot</strong>
</h3>

  <p>
    iSMART – Smart Mentor AI Robot Teacher is a groundbreaking innovation by iSpark Learning Solutions, designed to transform
    traditional education. Equipped with advanced artificial intelligence, natural language processing, and multilingual
    capabilities, the AI Teacher Robot delivers interactive lessons, clarifies student queries in real-time, and provides
    personalized learning experiences.
  </p>
  <p>
    It stands as a reliable assistant for human teachers, enhances classroom engagement, and supports academic success for
    students of all grades. With its ability to handle diverse tasks, from facial recognition attendance to coaching for
    competitive exams, iSMART is shaping the future of education with its unparalleled features and adaptability.
  </p>
</section>


      {/* Counters */}
      <section className="counter">
        {counterStats.map((item) => (
          <motion.div className="counter-item" key={item.label} whileHover={{ scale: 1.05 }}>
            <div className="counter-icon">{item.icon}</div>
            <h2>{item.count}</h2>
            <p>{item.label}</p>
          </motion.div>
        ))}
      </section>

      {/* Features */}
      <section className="features">
        <div className="features-content">
          <h3>
  <strong>Core</strong> <strong style={{ color: "#7c3aed" }}>iSMART Capabilities</strong>
</h3>

          <div className="features-list">
            {featuresData.map((f, i) => {
              const Icon = f.Icon;
              return (
                <motion.div key={f.title} className="feature-card" custom={i} variants={featureCardVariants} initial="initial" whileInView="inView" whileHover="hover">
                  <motion.span className="feature-icon" variants={featureIconVariants} whileHover="hover">
                    <Icon />
                  </motion.span>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
        <div className="features-image">
          <img src="/public/ismart-4.jpeg" alt="iSmart Features" />
        </div>
      </section>

      {/* Advantages */}
      <section className="advantages-section">
        <h3 style={{ fontSize:"25px" }}>
 <strong>Why Schools Choose</strong>  <strong style={{ color: "#7c3aed" }}>iSMART?</strong>
</h3>

        <div className="advantages-list">
          {advantagesData.map(({ Icon, title, desc }) => (
            <div className="advantage-card" key={title}>
              <span className="advantage-icon"><Icon /></span>
              <div>
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video Section */}
      <section className="video-section">
        <div className="video-image">
          {!isPlaying ? (
            <>
              <img src="/ismart-5.jpg" alt="iSmart in Action" className="preview-img" />
              <button className="play-btn" onClick={() => setIsPlaying(true)}><FaPlay /></button>
            </>
          ) : (
            <video controls autoPlay className="video-player">
              <source src="/ismart-video-1.mp4" type="video/mp4" />
            </video>
          )}
        </div>
      </section>

<Footer/>


    </div>
  );
};

export default HumanoidRobot;
