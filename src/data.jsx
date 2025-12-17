import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaReact, FaJsSquare, FaAws } from 'react-icons/fa';
import { SiCplusplus, SiC } from 'react-icons/si';

export const navLinks = [
  { name: "Home", to: "home" },
  { name: "Skills", to: "skills" },
  { name: "Certifications", to: "certifications" },
  { name: "Contact", to: "contact" },
];

export const heroData = {
  name: "Sreenivas Ajay",
  title: "Engineering Student at Fr. Conceicao Rodrigues College of Engineering",
  roles: ["Full Stack Developer", "Problem Solver", "Tech Enthusiast"],
  ctaPrimary: "Contact Me",
  ctaSecondary: "Download Resume",
};

export const skillsData = [
  { name: "Java", icon: <FaJava />, color: "#f89820", level: 90 },
  { name: "Python", icon: <FaPython />, color: "#3776ab", level: 85 },
  { name: "C++", icon: <SiCplusplus />, color: "#00599C", level: 75 },
  { name: "JavaScript", icon: <FaJsSquare />, color: "#f7df1e", level: 88 },
  { name: "React.js", icon: <FaReact />, color: "#61dafb", level: 92 },
  { name: "HTML5", icon: <FaHtml5 />, color: "#e34f26", level: 95 },
  { name: "CSS3", icon: <FaCss3Alt />, color: "#2965f1", level: 90 },
];

export const certificationsData = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Dec 2024",
    link: "#"
  },
  {
    title: "Full Stack Web Development",
    issuer: "Udemy Bootcamp",
    date: "Aug 2024",
    link: "#"
  },
  {
    title: "Data Structures & Algorithms",
    issuer: "LeetCode / HackerRank",
    date: "June 2024",
    link: "#"
  }
];