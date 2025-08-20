import React from 'react';
import { Link } from 'react-router-dom';
import { FaBook, FaChartLine, FaCertificate, FaCalendarAlt, FaPlay } from 'react-icons/fa';

const Dashboard = () => {
  // Sample data - replace with actual data from your backend
  const enrolledCourses = [
    {
      id: 1,
      title: "Full Stack AI Developer",
      progress: 65,
      nextLesson: "Building AI-Powered APIs",
      instructor: "Dr. Alex Kumar",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 2,
      title: "Data Science & AI",
      progress: 30,
      nextLesson: "Machine Learning Fundamentals",
      instructor: "Prof. Sarah Chen",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
  ];

  const recommendedCourses = [
    {
      id: 3,
      title: "AI-Powered App Development",
      instructor: "Michael Rodriguez",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      rating: 4.7,
      students: 756,
      duration: "8 weeks"
    },
    {
      id: 4,
      title: "AI Product Manager",
      instructor: "Jennifer Lee",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      rating: 4.9,
      students: 543,
      duration: "6 weeks"
    }
  ];

  const stats = [
    { title: "Courses Enrolled", value: "2", icon: <FaBook className="text-[#3b82f6]" /> },
    { title: "Completion Rate", value: "65%", icon: <FaChartLine className="text-[#fbbf24]" /> },
    { title: "Certificates", value: "1", icon: <FaCertificate className="text-[#8b5cf6]" /> },
    { title: "Next Assessment", value: "In 3 days", icon: <FaCalendarAlt className="text-green-500" /> }
  ];

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">Welcome back, Student!</h1>
        <p className="text-white/70">Track your progress and continue learning</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-[#0f172a] p-6 rounded-xl border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-[#1e293b] rounded-lg">
                {stat.icon}
              </div>
              <span className="text-2xl font-bold text-white">{stat.value}</span>
            </div>
            <p className="text-white/70">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Enrolled Courses */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Your Courses</h2>
          <Link to="/student/courses" className="text-[#3b82f6] hover:text-[#2563eb]">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {enrolledCourses.map((course) => (
            <div key={course.id} className="bg-[#0f172a] rounded-xl border border-white/10 overflow-hidden">
              <div className="flex">
                <div className="w-32 h-32 flex-shrink-0">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 p-4">
                  <h3 className="text-lg font-semibold text-white mb-1">{course.title}</h3>
                  <p className="text-white/70 text-sm mb-2">Instructor: {course.instructor}</p>
                  <div className="mb-2">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-white/70">Progress</span>
                      <span className="text-[#3b82f6]">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-[#1e293b] rounded-full h-2">
                      <div 
                        className="bg-[#3b82f6] h-2 rounded-full" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <p className="text-white/70 text-sm mb-3">Next: {course.nextLesson}</p>
                  <button className="w-full py-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-lg transition-all duration-300 flex items-center justify-center gap-2">
                    <FaPlay className="text-sm" />
                    <span>Continue Learning</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Courses */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Recommended for You</h2>
          <Link to="/student/courses" className="text-[#3b82f6] hover:text-[#2563eb]">
            Browse More
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {recommendedCourses.map((course) => (
            <div key={course.id} className="bg-[#0f172a] rounded-xl border border-white/10 overflow-hidden">
              <div className="flex">
                <div className="w-32 h-32 flex-shrink-0">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 p-4">
                  <h3 className="text-lg font-semibold text-white mb-1">{course.title}</h3>
                  <p className="text-white/70 text-sm mb-2">Instructor: {course.instructor}</p>
                  <div className="flex items-center gap-4 text-sm text-white/70 mb-3">
                    <span>⭐ {course.rating}</span>
                    <span>👥 {course.students}</span>
                    <span>⏱️ {course.duration}</span>
                  </div>
                  <button className="w-full py-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-lg transition-all duration-300">
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 