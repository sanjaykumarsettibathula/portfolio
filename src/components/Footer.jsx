import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full py-4 bg-black-100/55 text-white flex justify-center gap-6">
      <a
        href="https://github.com/sanjaykumarsettibathula"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-purple-400 transition-colors"
      >
        <FaGithub size={24} />
      </a>
      <a 
        href="https://www.linkedin.com/in/sanjay-kumar-settibathula-439310258" 
        target="_blank" 
        rel="noopener noreferrer"
        className="hover:text-blue-400 transition-colors"
      >
        <FaLinkedin size={24} />
      </a>
      <a
        href="mailto:sanjaysettibathula11@gmail.com"
        className="hover:text-green-400 transition-colors"
      >
        <FaEnvelope size={24} />
      </a>
    </footer>
  );
};

export default Footer;