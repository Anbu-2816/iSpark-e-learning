import React from "react";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { FaFacebookF, FaXTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa6";

const Footer = ({lang,translations}) => {
  return (
    <footer className="bg-gradient-to-r from-blue-400 to-violet-800 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Section */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <img src="/logo-dark.png" alt="iSpark logo" className="h-10"/>
            <span className="text-xl font-bold"></span>
          </div>
          <p className="text-sm mb-4 text-white text-justify">
  Empowering learners worldwide with cutting-edge education, hands-on training, and future-ready skills to thrive in the digital age. We bridge the gap between theory and practice, fostering innovation, critical thinking, and lifelong learning for success in an ever-evolving world.
</p>
        </div>

        {/* Quick Links */}
        <div>
  <h4 className="font-bold mb-3 border-b border-white-700 inline-block pb-1">
    Quick Links
  </h4>
  <ul className="space-y-2 text-sm">    
    {[
      { name: "Home", href: "/" },
      { name: "iSpark-VTU", href: "/ispark-vtu" },
      { name: "Courses", href: "/coursessection" },
      { name: "Products", href: "./products/humanoid-robot"},
      { name: "Success Stories", href: "/success-stories" },
    ].map((link, idx) => (
      <li key={idx}>
        <a href={link.href} className="text-white hover:text-yellow-400">
          {link.name}
        </a>
      </li>  
    ))}
  </ul>
</div>

        {/* Categories */}
<div>
  <h4 className="font-bold mb-3 border-b border-white-700 inline-block pb-1">
    Categories
  </h4>
  <ul className="space-y-2 text-sm">
    {[
      { name: "AI Driven Humanoid Robot", href: "/categories/ai-humanoid-robot" },
      { name: "AI in Industries", href: "/categories/ai-industries" },
      { name: "IOT/IIOT", href: "/categories/iot-iiot" },
      { name: "Cloud and Edge Computing", href: "/categories/cloud-edge-computing" },
      { name: "Cyber Security & Digital Forensics", href: "/categories/cybersecurity" },
    ].map((cat, idx) => (
      <li key={idx}>
        <a href={cat.href} className="text-white hover:text-yellow-400">
          {cat.name}
        </a>
      </li>
    ))}
  </ul>
</div>

        {/* Support */}
        <div>
          <h4 className="font-bold mb-3 border-b border-white-700 inline-block pb-1 text-white">
            Support
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              "Help Center",
              "Terms of Service",
              "Privacy Policy",
              "Refund Policy",
              "Community",
              "Student Support",
            ].map((item, idx) => (
              <li key={idx}>
                <a href="#" className="text-white hover:text-yellow-400">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>


      {/* Newsletter and Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-10 border-t border-white-700 pt-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0 text-sm text-center md:text-left text-white">
          Stay Updated — Get the latest course updates and exclusive offers
          delivered to your inbox.
        </div>
          <div className="flex space-x-4 text-lg">
      <a href="https://www.facebook.com/isparkskills" className="text-white hover:text-yellow-400 transition duration-300">
        <FaFacebookF />
      </a>
      <a href="https://www.linkedin.com/company/ispark-learning-solutions/" className="text-white hover:text-yellow-400 transition duration-300">
        <FaLinkedinIn />
      </a>
      <a href="https://x.com/iSparkLearning" className="text-white hover:text-yellow-400 transition duration-300">
        <FaXTwitter />
      </a>
      <a href="https://www.instagram.com/ispark_learning_solutions/" className="text-white hover:text-yellow-400 transition duration-300">
        <FaInstagram />
      </a>
      <a href="https://www.youtube.com/@isparklearningsolutions1486/featured" className="text-white hover:text-yellow-400 transition duration-300">
        <FaYoutube />  
      </a>
      
    </div>
        <div className="flex w-full md:w-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-l-md bg-gray-800 text-white focus:outline-none w-full md:w-64"
          />
          <button className="bg-yellow-400 text-black px-4 py-2 rounded-r-md font-semibold hover:bg-yellow-500">
            Subscribe
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center mt-6 text-sm text-white">
        © 2025 iSpark Learning Solutions. All rights reserved. Built for
        learners worldwide.
      </div>
    </footer>
  );
};

export default Footer;