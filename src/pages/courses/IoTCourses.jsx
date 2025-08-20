import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMicrochip, FaGraduationCap, FaUserGraduate, FaAward, FaStar, FaUsers, FaCheckCircle, FaArrowRight, FaArrowLeft, FaWifi, FaCloud, FaNetworkWired } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const coursesByLevel = {
  diploma: [
    {
      id: 1,
      title: "IoT Device Programming",
      description: "Learn to program and deploy IoT devices using popular platforms like Arduino and Raspberry Pi.",
      duration: "6 months",
      rating: 4.9,
      students: 2150,
      image: "https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&q=80&w=800",
      skills: ["Arduino", "Raspberry Pi", "Sensors", "Python"],
      features: [
        "Hands-on Projects",
        "IoT Lab Access",
        "Hardware Kits"
      ]
    },
    {
      id: 2,
      title: "IoT Networks & Protocols",
      description: "Master IoT communication protocols and network architectures for connected devices.",
      duration: "5 months",
      rating: 4.8,
      students: 1750,
      image: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=800",
      skills: ["MQTT", "LoRaWAN", "Zigbee", "Networking"],
      features: [
        "Protocol Labs",
        "Network Design",
        "Real-world Projects"
      ]
    },
    {
      id: 3,
      title: "Smart Home Automation",
      description: "Build smart home solutions using IoT technologies and automation systems.",
      duration: "4 months",
      rating: 4.9,
      students: 1950,
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800",
      skills: ["Home Assistant", "Z-Wave", "Automation", "Integration"],
      features: [
        "Smart Home Lab",
        "Automation Projects",
        "Industry Tools"
      ]
    }
  ],
  undergraduate: [
    {
      id: 4,
      title: "Advanced IoT Engineering",
      description: "Comprehensive program covering IoT architecture, security, and enterprise solutions.",
      duration: "12 months",
      rating: 4.9,
      students: 2400,
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
      skills: ["IoT Architecture", "Security", "Cloud Integration", "Edge Computing"],
      features: [
        "Enterprise Projects",
        "Industry Partners",
        "Career Support"
      ]
    },
    {
      id: 5,
      title: "Industrial IoT Solutions",
      description: "Learn to implement IoT solutions in industrial settings and manufacturing.",
      duration: "8 months",
      rating: 4.8,
      students: 1900,
      image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=800",
      skills: ["IIoT", "SCADA", "Industrial Protocols", "Data Analytics"],
      features: [
        "Industry 4.0 Lab",
        "Manufacturing Projects",
        "Certification"
      ]
    },
    {
      id: 6,
      title: "IoT Data Analytics",
      description: "Master data collection, analysis, and visualization for IoT systems.",
      duration: "10 months",
      rating: 4.9,
      students: 2100,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      skills: ["Data Analysis", "Visualization", "Machine Learning", "Big Data"],
      features: [
        "Analytics Projects",
        "Data Lab Access",
        "Industry Tools"
      ]
    }
  ],
  postgraduate: [
    {
      id: 7,
      title: "IoT Research & Innovation",
      description: "Advanced research in IoT technologies, protocols, and future innovations.",
      duration: "18 months",
      rating: 4.9,
      students: 950,
      image: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b?auto=format&fit=crop&q=80&w=800",
      skills: ["Research Methods", "Innovation", "Advanced IoT", "Emerging Tech"],
      features: [
        "Research Publication",
        "Innovation Lab",
        "Conference Access"
      ]
    },
    {
      id: 8,
      title: "IoT Security & Privacy",
      description: "Advanced study of security challenges and solutions in IoT systems.",
      duration: "15 months",
      rating: 4.8,
      students: 850,
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
      skills: ["Security", "Cryptography", "Privacy", "Risk Management"],
      features: [
        "Security Lab",
        "Penetration Testing",
        "Industry Projects"
      ]
    },
    {
      id: 9,
      title: "Edge Computing & IoT",
      description: "Advanced implementation of edge computing in IoT architectures.",
      duration: "14 months",
      rating: 4.9,
      students: 780,
      image: "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&q=80&w=800",
      skills: ["Edge Computing", "Distributed Systems", "Real-time Processing", "5G"],
      features: [
        "Edge Lab",
        "System Design",
        "Enterprise Solutions"
      ]
    }
  ]
};

const partners = [
  {
    name: 'Cisco',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Cisco_logo_blue_2016.svg/2560px-Cisco_logo_blue_2016.svg.png',
    description: 'IoT Networking Solutions'
  },
  {
    name: 'Intel',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Intel_logo_%282006-2020%29.svg/2560px-Intel_logo_%282006-2020%29.svg.png',
    description: 'IoT Hardware Partner'
  },
  {
    name: 'AWS',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/2560px-Amazon_Web_Services_Logo.svg.png',
    description: 'Cloud IoT Platform'
  },
  {
    name: 'Microsoft Azure',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Microsoft_Azure_Logo.svg/2560px-Microsoft_Azure_Logo.svg.png',
    description: 'IoT Cloud Services'
  },
  {
    name: 'Siemens',
    logo: 'https://imgs.search.brave.com/NtezZ3RrOUHnuGFYsA7nQAqEtRqu-4_6HZiWgOYyCmc/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi8zLzNjL1Np/ZW1lbnNfQUdfbG9n/by5zdmcvMjIwcHgt/U2llbWVuc19BR19s/b2dvLnN2Zy5wbmc',
    description: 'Industrial IoT Partner'
  },
  {
    name: 'Bosch',
    logo: 'https://imgs.search.brave.com/VT3TBZyhaiklpMIYYJkNy4TO-ce9i6IwTEBAHGiZ5ck/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi8xLzE2L0Jv/c2NoLWxvZ28uc3Zn/LzY0MHB4LUJvc2No/LWxvZ28uc3ZnLnBu/Zw',
    description: 'IoT Solutions Provider'
  },
  {
    name: 'Samsung',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/2560px-Samsung_Logo.svg.png',
    description: 'Smart Device Solutions'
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

const IoTCourses = () => {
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
          Internet of Things
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
        >
          Connect the World with{' '}
          <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 text-transparent bg-clip-text">
            IoT
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-xl max-w-3xl mx-auto mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
        >
          From smart devices to industrial automation, our IoT courses prepare you for the connected future.
          Join thousands of graduates building the Internet of Things.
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

export default IoTCourses; 