
import {
  logo,
  backend,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  gearXpert,
  project2,
  project3,
  mysql,
  express,
  aws,
  mui,
  
  gsap,
  framer,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  threejs,
} from '../assets'

// Import additional tech icons that might be available
import docker from '../assets/tech/docker.png';
import typescript from '../assets/tech/typescript.png';
import postgresql from '../assets/tech/postgresql.png';


// Import company logos
import meta from "../assets/company/meta.png";
import shopify from "../assets/company/shopify.png";


export const navLinks = [


  {
    id: "about",
    title: "About",
    
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Software Engineer",
    icon: backend,
  },
  {
    title: "AI Innovator",
    icon: mobile,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Express Js",
    icon: express,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "AWS",
    icon: aws,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "Git",
    icon: git,
  },
];

const experiences = [
  {
    title: "MERN Stack Developer",
    company_name: "CODEC Technologies",
    icon: meta,
    iconBg: "#1877f2",
    date: "Jun 2025 - July 2025",
    points: [
      "Developed a full stack e-commerce web application using MongoDB, Express.js, ReactJS, and Node.js.",
      "Implemented user authentication, real-time cart, and product search features.",
      "Built RESTful APIs for users, orders, and checkout logic.",
      "Used React Router, responsive UI, and React Redux for state management.",
      "Enhanced responsiveness across devices using Tailwind CSS and React Router.",
    ],
  },
  {
    title: "Web Developer",
    company_name: "LearnFlu",
    icon: shopify,
    iconBg: "#95BF46",
    date: "May 2024 - July 2024",
    points: [
      "Developed a responsive hotel booking site with login, listings, and admin dashboard.",
      "Created modular React components to speed up development and enhance maintainability.",
      "Enhanced responsiveness across devices using Tailwind CSS.",
      "Reduced frontend bundle size and used lazy loading for performance optimization.",
    ],
  },
];


const projects = [
  {
    name: "STAY SPOT - Hotel Booking Web App",
    description:
      "A comprehensive hotel booking platform built with React.js and Tailwind CSS. Features 100+ reusable components for enhanced development speed, designed user flow for hotel search, booking options, improving usability during testing.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: project2,
    source_code_link: "https://github.com/sanjaykumarsettibathula/hotel",
  },
  {
    name: "SHOP CRAFT - E-Commerce Website",
    description:
      "Full-stack e-commerce platform featuring product catalog, authentication, and CRUD functionality. Built with React.js, Node.js, Express.js, and MongoDB. Implemented REST APIs for users, orders, and checkout logic. Used React Router for responsive UI and React Redux for backend.",
    tags: [
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
      {
        name: "express",
        color: "white-text-gradient",
      },
    ],
    image: gearXpert,
    source_code_link: "https://github.com/sanjaykumarsettibathula/Ecommerce_website",
  },
  {
    name: "Reverse Video App - Python (Flask)",
    description:
      "AI-powered video processing application that allows users to upload videos and create reversed versions. Built with Flask backend for video processing and a responsive frontend. The application utilizes Flask backend and is deployed with HTML, CSS, and JavaScript.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "flask",
        color: "green-text-gradient",
      },
      {
        name: "opencv",
        color: "pink-text-gradient",
      },
      {
        name: "html",
        color: "white-text-gradient",
      },
    ],
    image: project3,
    source_code_link: "https://github.com/sanjaykumarsettibathula/reverse-video",
  },
];

export { services, technologies, experiences, projects };
