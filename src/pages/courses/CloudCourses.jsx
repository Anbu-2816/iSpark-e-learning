import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUserGraduate, FaAward, FaStar, FaUsers, FaCheckCircle, FaArrowRight, FaArrowLeft, FaCloud, FaServer, FaDatabase, FaLock } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const coursesByLevel = {
  diploma: [
    {
      id: 1,
      title: "Cloud Computing Fundamentals",
      description: "Master the basics of cloud computing with hands-on experience in major cloud platforms.",
      duration: "6 months",
      rating: 4.9,
      students: 2350,
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
      skills: ["AWS", "Azure", "GCP", "Cloud Basics"],
      features: [
        "Multi-Cloud Labs",
        "Industry Projects",
        "Cloud Certification"
      ]
    },
    {
      id: 2,
      title: "Cloud Infrastructure & Services",
      description: "Learn to deploy and manage cloud infrastructure and essential services.",
      duration: "5 months",
      rating: 4.8,
      students: 1950,
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
      skills: ["IaaS", "PaaS", "Virtualization", "Networking"],
      features: [
        "Infrastructure Labs",
        "Service Management",
        "Real Projects"
      ]
    },
    {
      id: 3,
      title: "Cloud Security Essentials",
      description: "Understand cloud security principles and implement secure cloud solutions.",
      duration: "4 months",
      rating: 4.9,
      students: 1750,
      image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=800",
      skills: ["Security", "Compliance", "Identity", "Access Management"],
      features: [
        "Security Labs",
        "Best Practices",
        "Industry Tools"
      ]
    }
  ],
  undergraduate: [
    {
      id: 4,
      title: "Advanced Cloud Architecture",
      description: "Design and implement scalable, highly available cloud solutions.",
      duration: "12 months",
      rating: 4.9,
      students: 2200,
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
      skills: ["Architecture", "Scalability", "High Availability", "Cost Optimization"],
      features: [
        "Architecture Labs",
        "Industry Projects",
        "Career Support"
      ]
    },
    {
      id: 5,
      title: "Cloud DevOps Engineering",
      description: "Master DevOps practices and tools in cloud environments.",
      duration: "8 months",
      rating: 4.8,
      students: 1850,
      image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&q=80&w=800",
      skills: ["DevOps", "CI/CD", "Automation", "Containers"],
      features: [
        "DevOps Pipeline",
        "Automation Labs",
        "Certification"
      ]
    },
    {
      id: 6,
      title: "Cloud Data Engineering",
      description: "Build and manage cloud-based data solutions and analytics platforms.",
      duration: "10 months",
      rating: 4.9,
      students: 1950,
      image: "https://images.unsplash.com/photo-1520869562399-e772f042f422?auto=format&fit=crop&q=80&w=800",
      skills: ["Data Engineering", "Analytics", "Big Data", "ETL"],
      features: [
        "Data Labs",
        "Analytics Tools",
        "Industry Projects"
      ]
    }
  ],
  postgraduate: [
    {
      id: 7,
      title: "Cloud Innovation & Research",
      description: "Advanced research in cloud computing technologies and future innovations.",
      duration: "18 months",
      rating: 4.9,
      students: 850,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      skills: ["Research", "Innovation", "Advanced Cloud", "Emerging Tech"],
      features: [
        "Research Projects",
        "Innovation Lab",
        "Conference Access"
      ]
    },
    {
      id: 8,
      title: "Enterprise Cloud Solutions",
      description: "Design and implement enterprise-grade cloud solutions and migrations.",
      duration: "15 months",
      rating: 4.8,
      students: 780,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      skills: ["Enterprise Architecture", "Migration", "Integration", "Strategy"],
      features: [
        "Enterprise Lab",
        "Migration Projects",
        "Industry Cases"
      ]
    },
    {
      id: 9,
      title: "Cloud Native Development",
      description: "Advanced cloud-native application development and microservices architecture.",
      duration: "14 months",
      rating: 4.9,
      students: 920,
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
      skills: ["Microservices", "Containers", "Serverless", "Cloud Native"],
      features: [
        "Development Lab",
        "System Design",
        "Modern Tools"
      ]
    }
  ]
};

const partners = [
  {
    name: 'AWS',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/2560px-Amazon_Web_Services_Logo.svg.png',
    description: 'Cloud Platform Partner'
  },
  {
    name: 'Microsoft Azure',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Microsoft_Azure_Logo.svg/2560px-Microsoft_Azure_Logo.svg.png',
    description: 'Cloud Services Partner'
  },
  {
    name: 'Google Cloud',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Google_Cloud_logo.svg/2560px-Google_Cloud_logo.svg.png',
    description: 'Cloud Technology Partner'
  },
  {
    name: 'IBM Cloud',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/2560px-IBM_logo.svg.png',
    description: 'Enterprise Cloud Partner'
  },
  {
    name: 'Oracle Cloud',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Oracle_logo.svg/2560px-Oracle_logo.svg.png',
    description: 'Database Cloud Partner'
  },
  {
    name: 'VMware',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Vmware.svg/2560px-Vmware.svg.png',
    description: 'Virtualization Partner'
  },
  {
    name: 'Red Hat',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Red_Hat_logo.svg/2560px-Red_Hat_logo.svg.png',
    description: 'Open Cloud Partner'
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

const CloudCourses = () => {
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
          Cloud Computing
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
        >
          Scale Your Skills with{' '}
          <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 text-transparent bg-clip-text">
            Cloud
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-xl max-w-3xl mx-auto mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
        >
          From infrastructure to architecture, master cloud computing with our comprehensive courses.
          Join thousands of professionals building the future of cloud technology.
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

export default CloudCourses; 