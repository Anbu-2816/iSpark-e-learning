import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaGraduationCap, FaUserGraduate, FaAward, FaStar, FaUsers, FaCheckCircle,
  FaArrowRight, FaArrowLeft, FaShieldAlt, FaLock, FaBug, FaKey
} from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const coursesByLevel = {
  diploma: [
    {
      id: 1,
      title: "Cybersecurity Fundamentals",
      description: "Learn core security principles and foundational defense strategies.",
      duration: "6 months",
      rating: 4.9,
      students: 2100,
      image: "/public/cyber-3.png",
      skills: ["Network Security", "Risk Management", "Security Basics"],
      features: [
        "Practical Labs",
        "Incident Response",
        "Certification Prep"
      ]
    },
    {
      id: 2,
      title: "Ethical Hacking Essentials",
      description: "Discover ethical hacking tools, techniques, and vulnerability testing.",
      duration: "5 months",
      rating: 4.8,
      students: 1900,
      image: "/public/cyber-4.png",
      skills: ["Penetration Testing", "Kali Linux", "Recon"],
      features: [
        "Hands-on Hacking Labs",
        "Bug Bounty Basics",
        "Real Attack Scenarios"
      ]
    },
    {
      id: 3,
      title: "Defensive Security",
      description: "Master blue-team techniques to prevent cyberattacks.",
      duration: "4 months",
      rating: 4.9,
      students: 1750,
      image: "/public/cyber-5.png",
      skills: ["Firewall", "IDS/IPS", "Threat Monitoring"],
      features: [
        "SIEM Training",
        "Endpoint Protection",
        "Incident Handling"
      ]
    }
  ],
  undergraduate: [
    {
      id: 4,
      title: "Advanced Penetration Testing",
      description: "Exploit real-world vulnerabilities and secure enterprise systems.",
      duration: "12 months",
      rating: 4.9,
      students: 1850,
      image: "/public/cyber-6.png",
      skills: ["Advanced Exploits", "Red Teaming", "Metasploit"],
      features: [
        "Enterprise Pentest Labs",
        "Capture the Flag (CTF)",
        "Industry Projects"
      ]
    },
    {
      id: 5,
      title: "Digital Forensics & Incident Response",
      description: "Investigate cybercrime and analyze digital evidence.",
      duration: "8 months",
      rating: 4.8,
      students: 1600,
      image: "/public/cyber-7.png",
      skills: ["Forensics Tools", "Chain of Custody", "Malware Analysis"],
      features: [
        "Real Case Studies",
        "Forensic Labs",
        "Courtroom Reporting"
      ]
    },
    {
      id: 6,
      title: "Cloud & Application Security",
      description: "Secure cloud platforms and web applications from advanced threats.",
      duration: "10 months",
      rating: 4.9,
      students: 1720,
      image: "/public/cyber-8.png",
      skills: ["OWASP", "Cloud Security", "API Protection"],
      features: [
        "OWASP Top 10 Labs",
        "Cloud Security Controls",
        "Secure Coding"
      ]
    }
  ],
  postgraduate: [
    {
      id: 7,
      title: "Cyber Threat Intelligence",
      description: "Analyze, detect, and mitigate advanced persistent threats.",
      duration: "18 months",
      rating: 4.9,
      students: 850,
      image: "/public/cyber-9.png",
      skills: ["Threat Intel", "Malware Reverse Engineering", "APT Defense"],
      features: [
        "Threat Hunting Labs",
        "Advanced SOC Simulation",
        "Global Threat Feeds"
      ]
    },
    {
      id: 8,
      title: "Security Architecture & Governance",
      description: "Design secure enterprise systems and manage compliance frameworks.",
      duration: "15 months",
      rating: 4.8,
      students: 720,
      image: "/public/cyber-1.png",
      skills: ["Compliance", "Zero Trust", "Security Frameworks"],
      features: [
        "ISO/IEC 27001 Training",
        "Policy Design",
        "Governance Projects"
      ]
    },
    {
      id: 9,
      title: "AI in Cybersecurity",
      description: "Leverage AI/ML to predict, detect, and prevent cyberattacks.",
      duration: "14 months",
      rating: 4.9,
      students: 950,
      image: "/public/cyber-2.png",
      skills: ["AI for Security", "Behavioral Analytics", "Automated Defense"],
      features: [
        "AI Security Tools",
        "Data-driven Defense",
        "Industry Projects"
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
      
      {/* Details */}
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

const CybersecurityCourses = () => {
  const { isDark } = useTheme();
  const navigate = useNavigate();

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
        <FaArrowLeft className={`text-lg ${isDark ? 'text-white' : 'text-gray-700'} group-hover:-translate-x-1 transition-transform`} />
        <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-700'}`}>
          Back
        </span>
      </motion.button>

      {/* Hero */}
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
          CyberSecurity
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
        >
          Secure the Future with{' '}
          <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 text-transparent bg-clip-text">
            Cybersecurity
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-xl max-w-3xl mx-auto mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
        >
          Become a cybersecurity expert with courses covering ethical hacking, digital forensics,
          and advanced threat intelligence.
        </motion.p>
      </div>


      {/* Courses */}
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
              <CourseCard key={course.id} course={course}/>
            ))}
          </div>
        </div>
      ))}
            {/* Partners */}
      <div className="max-w-7xl mx-auto mb-20 overflow-hidden">
        <h2 className={`text-2xl font-bold text-center mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Our Industry Partners
        </h2>
        <div className="relative">
          <motion.div 
            className="flex gap-8 py-4"
            animate={{ x: ["0%", "-90%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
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

export default CybersecurityCourses;
