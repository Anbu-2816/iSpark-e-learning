import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaGraduationCap, FaUserGraduate, FaAward, FaStar, FaUsers, FaCheckCircle, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const coursesByLevel = {
  diploma: [
    {
      id: 1,
      title: "Fundamentals of Humanoid Robotics",
      description: "Learn the basics of humanoid robots including sensors, actuators, and control systems. Build your first humanoid prototype.",
      duration: "6 months",
      rating: 4.9,
      students: 2100,
      image: "/public/h1.png",
      skills: ["Robotics Basics", "Sensors", "Actuators", "Arduino/Pi"],
      features: [
        "Hands-on Humanoid Kit",
        "Beginner-Friendly",
        "Project-Based Learning"
      ]
    },
    {
      id: 2,
      title: "AI & Robotics Integration",
      description: "Combine AI algorithms with robotics hardware for real-world applications such as gesture recognition and automation.",
      duration: "5 months",
      rating: 4.8,
      students: 1900,
      image: "/public/h2.png",
      skills: ["Python", "AI Integration", "Computer Vision", "ROS"],
      features: [
        "AI-driven Motion Control",
        "Industry-Level Use Cases",
        "Live Hardware Demos"
      ]
    },
    {
      id: 3,
      title: "Humanoid Motion & Control Systems",
      description: "Understand kinematics and dynamics for humanoid motion planning and control using AI algorithms.",
      duration: "4 months",
      rating: 4.9,
      students: 1750,
      image: "/public/h3.png",
      skills: ["Inverse Kinematics", "Control Systems", "AI Motion Planning", "Actuator Dynamics"],
      features: [
        "Simulation + Hardware Practice",
        "Realistic Humanoid Movements",
        "Mathematical Foundation"
      ]
    }
  ],
  undergraduate: [
    {
      id: 4,
      title: "Advanced Humanoid AI Engineering",
      description: "Design and program humanoid robots with advanced AI features like natural walking, face detection, and voice interaction.",
      duration: "12 months",
      rating: 4.9,
      students: 3100,
      image: "/public/h4.png",
      skills: ["Deep Learning", "ROS", "AI Motion Control", "Embedded Systems"],
      features: [
        "Full-Stack Robotics",
        "Hardware + Cloud Integration",
        "Industry Certification"
      ]
    },
    {
      id: 5,
      title: "AI-Driven Human Interaction",
      description: "Develop humanoid robots that interact naturally with humans using speech recognition, NLP, and emotional AI.",
      duration: "8 months",
      rating: 4.8,
      students: 2600,
      image: "/public/h5.png",
      skills: ["Speech Recognition", "NLP", "Emotion AI", "Human-Robot Interaction"],
      features: [
        "Voice Control Integration",
        "Real-Time Interaction",
        "Live Projects"
      ]
    },
    {
      id: 6,
      title: "Industrial Humanoid Robotics",
      description: "Specialize in humanoid robots for industrial automation, manufacturing, and collaborative tasks.",
      duration: "10 months",
      rating: 4.9,
      students: 2400,
      image: "/public/h6.png",
      skills: ["Automation", "AI Vision Systems", "Safety Protocols", "Industrial Robotics"],
      features: [
        "Real Factory Simulations",
        "Industry Partnerships",
        "Job Placement Assistance"
      ]
    }
  ],
  postgraduate: [
    {
      id: 7,
      title: "Humanoid Robotics Research & Innovation",
      description: "Contribute to cutting-edge humanoid research. Focus on AI-driven autonomy, adaptive learning, and future robotics trends.",
      duration: "18 months",
      rating: 4.9,
      students: 1200,
      image: "/public/h7.png",
      skills: ["AI Research", "Adaptive Robotics", "Autonomous Systems", "Machine Ethics"],
      features: [
        "Publish in Top Journals",
        "Research Lab Access",
        "Conference Sponsorship"
      ]
    },
    {
      id: 8,
      title: "Leadership in Robotics & AI",
      description: "Master leadership strategies for robotics-driven enterprises. Learn how to manage large-scale robotics projects.",
      duration: "15 months",
      rating: 4.8,
      students: 980,
      image: "/public/h8.png",
      skills: ["Project Leadership", "AI Strategy", "Innovation Management", "Enterprise Robotics"],
      features: [
        "Leadership Workshops",
        "Global Robotics Network",
        "Case Studies from Industry"
      ]
    },
    {
      id: 9,
      title: "Advanced Humanoid Systems Architecture",
      description: "Design large-scale humanoid robot architectures focusing on AI scalability, multi-agent systems, and edge computing.",
      duration: "14 months",
      rating: 4.9,
      students: 1100,
      image: "/public/h9.png",
      skills: ["System Architecture", "Cloud Robotics", "AI Scalability", "Edge Computing"],
      features: [
        "Advanced Robotics Labs",
        "Industry-Level Projects",
        "Enterprise Integration"
      ]
    }
  ]
};


const partners = [
  {
    name: 'Google',
    logo: 'https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png',
    description: 'Partnership with Google Cloud & AI'
  },
  {
    name: 'Microsoft',
    logo: 'https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE1Mu3b?ver=5c31',
    description: 'Microsoft Azure AI Collaboration'
  },
  {
    name: 'IBM',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
    description: 'IBM Watson AI Integration'
  },
  {
    name: 'NVIDIA',
    logo: 'https://www.nvidia.com/etc/designs/nvidiaGDC/clientlibs_base/images/NVIDIA-Logo.svg',
    description: 'GPU & Deep Learning Partner'
  },
  {
    name: 'Amazon',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    description: 'AWS AI & ML Solutions'
  },
  {
    name: 'Intel',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Intel_logo_%282006-2020%29.svg',
    description: 'AI Hardware Acceleration'
  },
  {
    name: 'Oracle',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg',
    description: 'Enterprise AI Solutions'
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
        <div className={`flex items-center gap-1 ${isDark ? 'text-purple-600' : 'text-purple-600'}`}>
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
                ? 'bg-purple-500/10 text-purple-600'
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
      <button className={`w-full py-3 rounded-lg font-semibold ${
        isDark
          ? 'bg-purple-600 hover:bg-purple-400 text-white'
          : 'bg-purple-600 hover:bg-purple-400 text-white'
      } transition-colors duration-300 flex items-center justify-center gap-2 group`}>
        <span>Enroll Now</span>
        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
      </button>
    </motion.div>
  );
};

const AICourses = () => {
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
          AI Driven Humanoid Robot
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
        >
          Master the Future with{' '}
          <span className="bg-gradient-to-r from-purple-600 via-purple-600 to-purple-600 text-transparent bg-clip-text">
            AI Driven Humanoid Robot
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-xl max-w-3xl mx-auto mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
        >
          From foundational concepts to advanced applications, our AI courses prepare you for the future of technology.
          Join thousands of successful graduates earning top positions in leading tech companies.
        </motion.p>
      </div>

      {/* Course Categories */}
      {Object.entries(coursesByLevel).map(([level, courses]) => (
        <div key={level} className="max-w-7xl mx-auto mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r from-purple-400 to-blue-600 flex items-center justify-center ${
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
            animate={{ x: ["0%", "-50%"] }}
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

export default AICourses; 