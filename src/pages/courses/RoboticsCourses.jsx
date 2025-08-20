import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaGraduationCap, FaUserGraduate, FaAward, FaStar, FaUsers, FaCheckCircle, FaArrowRight, FaArrowLeft, FaCogs, FaMicrochip, FaIndustry } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const coursesByLevel = {
  diploma: [
    {
      id: 1,
      title: "Industrial Robotics Fundamentals",
      description: "Master industrial robotics programming and operation. Learn to work with major robotics platforms and automation systems.",
      duration: "6 months",
      rating: 4.9,
      students: 1850,
      image: "https://images.unsplash.com/photo-1581091007718-0c50d599bfd0?auto=format&fit=crop&q=80&w=800",
      skills: ["Robot Programming", "PLC", "Industrial Automation", "Safety Systems"],
      features: [
        "Hands-on Lab Experience",
        "Industry Certifications",
        "Real Robot Programming"
      ]
    },
    {
      id: 2,
      title: "Autonomous Systems & Control",
      description: "Learn to design and program autonomous robotic systems with advanced control mechanisms.",
      duration: "5 months",
      rating: 4.8,
      students: 1450,
      image: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=800",
      skills: ["Control Systems", "Sensors", "Autonomous Navigation", "ROS"],
      features: [
        "Autonomous Projects",
        "Simulation Training",
        "Industry Software"
      ]
    },
    {
      id: 3,
      title: "Robotics Maintenance & Service",
      description: "Comprehensive training in maintaining and servicing industrial and commercial robots.",
      duration: "4 months",
      rating: 4.9,
      students: 1650,
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=800",
      skills: ["Maintenance", "Troubleshooting", "Repair", "Documentation"],
      features: [
        "Practical Workshops",
        "Service Certification",
        "Industry Tools"
      ]
    }
  ],
  undergraduate: [
    {
      id: 4,
      title: "Advanced Robotics Engineering",
      description: "Comprehensive program covering robotics design, control systems, and advanced programming.",
      duration: "12 months",
      rating: 4.9,
      students: 2200,
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
      skills: ["Robot Design", "Control Theory", "Advanced Programming", "System Integration"],
      features: [
        "Design Projects",
        "Research Opportunities",
        "Industry Partnerships"
      ]
    },
    {
      id: 5,
      title: "Collaborative Robotics",
      description: "Learn to design and implement collaborative robot systems for modern manufacturing.",
      duration: "8 months",
      rating: 4.8,
      students: 1800,
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
      skills: ["Cobot Programming", "Safety Systems", "Human-Robot Interaction", "Process Optimization"],
      features: [
        "Cobot Lab Access",
        "Safety Certification",
        "Industry Projects"
      ]
    },
    {
      id: 6,
      title: "Manufacturing Automation",
      description: "Master modern manufacturing automation systems and Industry 4.0 technologies.",
      duration: "10 months",
      rating: 4.9,
      students: 1900,
      image: "https://img.freepik.com/premium-photo/car-factory-office-caucasian-male-automotive-engineer-sitting-his-desk-working-green-screen_1313853-79256.jpg?uid=R141123223&ga=GA1.1.1336243754.1745628625&semt=ais_hybrid&w=740",
      skills: ["Industry 4.0", "Smart Manufacturing", "IIoT", "Process Control"],
      features: [
        "Digital Twin Projects",
        "Industry Visits",
        "Automation Lab"
      ]
    }
  ],
  postgraduate: [
    {
      id: 7,
      title: "Advanced Robot Dynamics",
      description: "Research-focused program on robot dynamics, control theory, and advanced manipulation.",
      duration: "18 months",
      rating: 4.9,
      students: 850,
      image: "https://images.unsplash.com/photo-1580835239846-5bb9ce03c8c3?auto=format&fit=crop&q=80&w=800",
      skills: ["Dynamic Systems", "Advanced Control", "Optimization", "Research Methods"],
      features: [
        "Research Publication",
        "Advanced Lab Access",
        "Conference Participation"
      ]
    },
    {
      id: 8,
      title: "AI in Robotics",
      description: "Integration of artificial intelligence and machine learning in robotic systems.",
      duration: "15 months",
      rating: 4.8,
      students: 750,
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800",
      skills: ["Machine Learning", "Computer Vision", "Neural Control", "AI Integration"],
      features: [
        "AI Lab Projects",
        "Research Focus",
        "Industry Applications"
      ]
    },
    {
      id: 9,
      title: "Robotic System Architecture",
      description: "Design and implementation of complex robotic system architectures.",
      duration: "14 months",
      rating: 4.9,
      students: 680,
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
      skills: ["System Architecture", "Integration", "Distributed Systems", "Cloud Robotics"],
      features: [
        "Architecture Projects",
        "System Design",
        "Enterprise Solutions"
      ]
    }
  ]
};

const partners = [
  {
    name: 'ABB',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/ABB_logo.svg/2560px-ABB_logo.svg.png',
    description: 'Industrial Robotics Partner'
  },
  {
    name: 'KUKA',
    logo: 'https://www.kuka.com/-/media/kuka-corporate/images/home/logos/kuka_logo.svg?rev=-1&hash=D89635BD83E7413E2F1D8545163A3AA1',
    description: 'Advanced Robotics Solutions'
  },
  {
    name: 'Fanuc',
    logo: 'https://www.fanucamerica.com/images/default-source/default/logo.png?sfvrsn=3f4d42be_2',
    description: 'Manufacturing Automation Partner'
  },
  {
    name: 'Universal Robots',
    logo: 'https://imgs.search.brave.com/-_wJo7ufN9YB6X2et3x3245LLBkJD3GzaSJQC1sVGn8/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi8yLzI5L1Vu/aXZlcnNhbF9yb2Jv/dHNfbG9nby5zdmcv/MjIwcHgtVW5pdmVy/c2FsX3JvYm90c19s/b2dvLnN2Zy5wbmc',
    description: 'Collaborative Robots Partner'
  },
  {
    name: 'Boston Dynamics',
    logo: 'https://bostondynamics.com/wp-content/uploads/2023/03/Logo-v2.svg',
    description: 'Advanced Mobility Systems'
  },
  {
    name: 'Siemens',
    logo: 'https://imgs.search.brave.com/NtezZ3RrOUHnuGFYsA7nQAqEtRqu-4_6HZiWgOYyCmc/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi8zLzNjL1Np/ZW1lbnNfQUdfbG9n/by5zdmcvMjIwcHgt/U2llbWVuc19BR19s/b2dvLnN2Zy5wbmc',
    description: 'Industrial Automation Solutions'
  },
  {
    name: 'Yaskawa',
    logo: 'https://imgs.search.brave.com/BZsVCpVJetk3-fTI7lHl-rEUzBzstwPrPepS6Ges_84/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi83LzdiL1lh/c2thd2FfbG9nby5z/dmcvMjUwcHgtWWFz/a2F3YV9sb2dvLnN2/Zy5wbmc',
    description: 'Motion Control & Robotics'
  }
];

const CourseCard = ({ course }) => {
  const { isDark } = useTheme();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`rounded-xl p-6 ${
        isDark
          ? 'bg-white/5 hover:bg-white/10'
          : 'bg-white hover:bg-purple-50'
      } border ${
        isDark
          ? 'border-purple-500/20'
          : 'border-purple-100'
      } transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 group`}
    >
      {/* Course Image */}
      <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
        <img 
          src={course.image} 
          alt={course.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
        {course.title}
      </h3>
      
      <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        {course.description}
      </p>
      
      {/* Course Details */}
      <div className="flex items-center gap-4 mb-4">
        <div className={`flex items-center gap-1 ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
          <FaGraduationCap />
          <span>{course.duration}</span>
        </div>
        <div className="flex items-center gap-1 text-yellow-500">
          <FaStar />
          <span>{course.rating}</span>
        </div>
        <div className={`flex items-center gap-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          <FaUsers />
          <span>{course.students}</span>
        </div>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-4">
        {course.skills.map((skill, index) => (
          <span
            key={index}
            className={`px-3 py-1 rounded-full text-sm ${
              isDark
                ? 'bg-purple-500/10 text-purple-400'
                : 'bg-purple-100 text-purple-600'
            }`}
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Features */}
      <div className="mb-6">
        {course.features.map((feature, index) => (
          <div key={index} className="flex items-center gap-2 mb-2">
            <FaCheckCircle className={`${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* Enroll Button */}
      <button className={`w-full py-3 rounded-lg font-medium ${
        isDark
          ? 'bg-purple-500 hover:bg-purple-600 text-white'
          : 'bg-purple-600 hover:bg-purple-700 text-white'
      } transition-colors duration-300 flex items-center justify-center gap-2 group`}>
        <span>Enroll Now</span>
        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
      </button>
    </motion.div>
  );
};

const RoboticsCourses = () => {
  const { isDark } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen py-20 px-4">
      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate('/')}
        className={`fixed top-8 left-8 z-50 flex items-center gap-2 px-4 py-2 rounded-xl ${
          isDark
            ? 'bg-white/10 hover:bg-white/20'
            : 'bg-white hover:bg-gray-100'
        } border ${
          isDark
            ? 'border-white/10 hover:border-white/20'
            : 'border-gray-200 hover:border-gray-300'
        } transition-all duration-300 group shadow-lg backdrop-blur-sm`}
      >
        <FaArrowLeft className={`text-lg ${
          isDark ? 'text-white' : 'text-gray-700'
        } group-hover:-translate-x-1 transition-transform`} />
        <span className={`font-medium ${
          isDark ? 'text-white' : 'text-gray-700'
        }`}>
          Back
        </span>
      </motion.button>

      {/* Hero Section */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`inline-block px-4 py-2 rounded-full text-sm mb-6 border ${
            isDark 
              ? 'bg-white/5 border-white/10 text-gray-300'
              : 'bg-purple-50 border-purple-100 text-purple-600'
          }`}
        >
          <span className="mr-2 text-purple-500">✦</span>
          Robotics & Automation
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
        >
          Build the Future with{' '}
          <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 text-transparent bg-clip-text">
            Robotics
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-xl max-w-3xl mx-auto mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
        >
          From industrial automation to collaborative robots, our courses prepare you for the robotics revolution.
          Join thousands of graduates working with cutting-edge robotic systems.
        </motion.p>
      </div>

    

      {/* Course Categories */}
      {Object.entries(coursesByLevel).map(([level, courses]) => (
        <div key={level} className="max-w-7xl mx-auto mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center ${
              isDark ? 'shadow-lg shadow-purple-500/20' : 'shadow-lg shadow-purple-200'
            }`}>
              {level === 'diploma' && <FaGraduationCap className="text-2xl text-white" />}
              {level === 'undergraduate' && <FaUserGraduate className="text-2xl text-white" />}
              {level === 'postgraduate' && <FaAward className="text-2xl text-white" />}
            </div>
            <h2 className={`text-3xl font-bold capitalize ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {level} Courses
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      ))}
        {/* Partners Section */}
      <div className="max-w-7xl mx-auto mb-20 overflow-hidden">
        <h2 className={`text-2xl font-bold text-center mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Our Industry Partners
        </h2>
        <div className="relative">
          <motion.div 
            className="flex gap-8 py-4"
            animate={{ x: ["0%", "-90%"] }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {[...partners, ...partners].map((partner, index) => (
              <motion.div
                key={`${partner.name}-${index}`}
                className={`flex-shrink-0 p-6 rounded-xl ${
                  isDark
                    ? 'bg-white/5 hover:bg-white/10'
                    : 'bg-white hover:bg-purple-50'
                } border ${
                  isDark
                    ? 'border-purple-500/20'
                    : 'border-purple-100'
                } transition-all duration-300 group min-w-[280px]`}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-12 object-contain mx-auto mb-4 filter dark:invert"
                />
                <p className={`text-sm text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {partner.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default RoboticsCourses;