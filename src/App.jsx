import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaAws,
  FaBars,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaGraduationCap,
  FaAward,
} from "react-icons/fa";

/* ================= ANIMATION VARIANTS ================= */
const fadeUp = { hidden: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0, transition: { duration: 0.8 } } };
const fadeLeft = { hidden: { opacity: 0, x: -60 }, show: { opacity: 1, x: 0, transition: { duration: 0.8 } } };
const fadeRight = { hidden: { opacity: 0, x: 60 }, show: { opacity: 1, x: 0, transition: { duration: 0.8 } } };

/* ================= MAIN APP ================= */
export default function App() {
  return (
    <div className="relative font-sans scroll-smooth text-white">
      {/* Background */}
      <div className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-20" style={{ backgroundImage: "url('/bg.jpg')" }} />
      <div className="fixed inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/70 -z-10" />

      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  );
}

/* ================= NAVBAR ================= */
function Navbar() {
  const [open, setOpen] = useState(false);
  const menu = ["about", "education", "skills", "experience", "projects", "certifications", "achievements", "contact"];

  return (
    <nav className="fixed w-full top-0 z-50 bg-white/10 backdrop-blur-md px-8 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold tracking-wide bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Dattatray Vadare</h1>

      <div className="hidden md:flex space-x-6">
        {menu.map((item, index) => (
          <motion.a
            key={item}
            href={`#${item}`}
            className="hover:text-blue-400 transition capitalize"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
          >
            {item}
          </motion.a>
        ))}
      </div>

      <FaBars className="md:hidden cursor-pointer text-xl" onClick={() => setOpen(!open)} />

      {open && (
        <div className="absolute top-16 right-8 bg-white/20 backdrop-blur-lg p-6 rounded-xl shadow-xl flex flex-col space-y-4 md:hidden">
          {menu.map((item) => (
            <a key={item} href={`#${item}`} onClick={() => setOpen(false)}>{item}</a>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ================= HERO ================= */
function Hero() {
  const [text, setText] = useState("");
  const fullText = "Java Full Stack Developer";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24">
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl"> {/* Reduced gap */}

        <motion.div variants={fadeLeft} initial="hidden" animate="show">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            {text}<span className="animate-pulse text-white">|</span>
          </h1>

          <p className="mt-4 text-lg text-gray-300 leading-relaxed"> {/* Reduced mt */}
            Full Stack Java Developer with 3+ years of experience building scalable enterprise applications using Java, Spring Boot, Hibernate, and REST APIs. Skilled in ReactJS, cloud technologies, microservices, CI/CD, and secure digital signature integrations.
          </p>

          <div className="flex space-x-6 mt-8 text-4xl">
            <FaJava className="text-red-500 hover:scale-125 transition" />
            <FaReact className="text-blue-400 hover:scale-125 transition animate-spin" />
            <FaAws className="text-yellow-400 hover:scale-125 transition" />
          </div>

          <div className="mt-6 flex flex-wrap gap-4"> {/* Reduced mt */}
            <motion.a whileHover={{ scale: 1.05 }} href="/Dattatray_Vadare_8459017837.pdf" download className="bg-gradient-to-r from-blue-500 to-purple-500 px-8 py-3 rounded-full shadow-lg transition">
              Download Resume
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} href="https://github.com/DattaVadare" target="_blank" className="bg-gray-700 px-8 py-3 rounded-full shadow-lg transition flex items-center gap-2">
              <FaGithub /> GitHub
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} href="https://www.linkedin.com/in/dattatray-vadare-10b2b0256/" target="_blank" className="bg-blue-700 px-8 py-3 rounded-full shadow-lg transition flex items-center gap-2">
              <FaLinkedin /> LinkedIn
            </motion.a>
          </div>
        </motion.div>

        {/* Profile Photo */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-30 rounded-full"></div>
            <img
              src="/profile1.jpg"
              alt="Profile"
              className="w-72 h-72 rounded-full object-cover border-4 border-white shadow-2xl"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

/* ================= SECTION WRAPPER ================= */
function Section({ id, title, children }) {
  return (
    <motion.section
      id={id}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="py-12 px-6 text-center" // Reduced padding
    >
      <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">{title}</h2> {/* Reduced margin */}
      {children}
    </motion.section>
  );
}

/* ================= ABOUT ================= */
function About() {
  return (
    <Section id="about" title="About Me">
      <p className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
        Passionate Full Stack Java Developer with 3+ years of experience building secure, scalable enterprise applications. Specialized in Spring Boot, ReactJS, and cloud-ready microservices architecture, with a strong focus on clean code, performance, and secure digital solutions.
      </p>
    </Section>
  );
}

/* ================= EDUCATION ================= */
function Education() {
  const edu = [{ degree: "Bachelor of Computer Science", year: "2019 - 2022", college: "Sangameshwar College (Autonomous), Solapur" }];
  return (
    <Section id="education" title="Education">
      <div className="max-w-3xl mx-auto space-y-4"> {/* Reduced space */}
        {edu.map((item, idx) => (
          <motion.div key={idx} whileHover={{ scale: 1.03, y: -5 }} transition={{ type: "spring", stiffness: 120 }} className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="text-left">
              <h3 className="text-xl font-semibold">{item.degree}</h3>
              <p className="text-gray-300">{item.college}</p>
            </div>
            <span className="text-gray-400 mt-2 md:mt-0">{item.year}</span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ================= SKILLS ================= */
function Skills() {
  const skills = [
    { name: "Java", level: 90 },
    { name: "Spring Boot", level: 85 },
    { name: "ReactJS", level: 80 },
    { name: "AWS", level: 75 },
    { name: "Hibernate", level: 80 },
    { name: "MySQL", level: 85 },
  ];
  return (
    <Section id="skills" title="Technical Skills">
      <div className="max-w-4xl mx-auto space-y-4"> {/* Reduced space */}
        {skills.map((skill, idx) => (
          <div key={idx}>
            <div className="flex justify-between mb-2">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-600 h-3 rounded-full">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1, delay: idx * 0.2, type: "spring", stiffness: 80 }}
                className="bg-gradient-to-r from-blue-400 to-purple-400 h-3 rounded-full"
                whileHover={{ scaleY: 1.2 }}
              />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ================= EXPERIENCE ================= */
function Experience() {
  return (
    <Section id="experience" title="Experience">
      <motion.div className="max-w-3xl mx-auto bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-xl cursor-pointer" whileHover={{ scale: 1.03, y: -5 }} transition={{ type: "spring", stiffness: 120 }}>
        <h3 className="text-2xl font-semibold">Jr. Software Developer</h3>
        <p className="text-gray-300 mt-2">SutiSoft Pvt Ltd</p>
        <p className="mt-4 text-gray-200">
          Developed a secure digital signature platform using Java, Spring Boot, and REST APIs. Deployed on AWS EC2 with S3, MySQL (Hibernate/JPA). Implemented audit logging, Docker containerization, and tested using JUnit & Postman. Optimized document processing efficiency and reduced manual paperwork.
        </p>
      </motion.div>
    </Section>
  );
}

/* ================= PROJECTS ================= */
function Projects() {
  const projects = [
    { title: "Digital Signature Platform", desc: "Sign Anytime, Anywhere with Our Simple and Legally Binding eSignature Solution. Enterprise-grade security with verification & authentication." },
    { title: "API Rate Limiter – Token Bucket", desc: "Scalable API Rate Limiter using Token Bucket algorithm with Java & Spring Boot. Per-user and per-endpoint limiting. Returns HTTP 429 on limit exceed." },
  ];
  return (
    <Section id="projects" title="Projects">
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto"> {/* Reduced gap */}
        {projects.map((proj, idx) => (
          <motion.div key={idx} whileHover={{ scale: 1.05, rotateY: 10 }} whileTap={{ scale: 0.95 }} transition={{ duration: 0.4, type: "spring" }} className="p-6 rounded-2xl shadow-xl bg-white/90 backdrop-blur-lg border border-white/40 text-gray-800 cursor-pointer">
            <h3 className="text-2xl font-semibold mb-4 text-blue-600">{proj.title}</h3>
            <p className="text-gray-700">{proj.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ================= CERTIFICATIONS ================= */
function Certifications() {
  const certs = ["AWS Certified Solutions Architect – Associate", "Oracle Certified Java Programmer", "ReactJS Developer Certification"];
  return (
    <Section id="certifications" title="Certifications">
      <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-4"> {/* Reduced gap */}
        {certs.map((cert, idx) => (
          <motion.div key={idx} whileHover={{ scale: 1.05, y: -5 }} transition={{ type: "spring", stiffness: 120 }} className="bg-white/20 backdrop-blur-lg border border-white/30 p-4 rounded-xl shadow-md flex items-center gap-4 cursor-pointer">
            <FaGraduationCap className="text-yellow-400 text-2xl animate-bounce-slow" />
            <span className="text-gray-200">{cert}</span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ================= ACHIEVEMENTS ================= */
function Achievements() {
  const achievements = ["1st Prize – Office Dance Competition", "1st Prize – Office Comedy Skit", "Improved document processing efficiency by 40% at SutiSoft"];
  return (
    <Section id="achievements" title="Achievements">
      <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-4"> {/* Reduced gap */}
        {achievements.map((ach, idx) => (
          <motion.div key={idx} whileHover={{ scale: 1.05, y: -5 }} transition={{ type: "spring", stiffness: 120 }} className="bg-white/20 backdrop-blur-lg border border-white/30 p-4 rounded-xl shadow-md flex items-center gap-4 cursor-pointer">
            <FaAward className="text-pink-400 text-2xl animate-bounce-slow" />
            <span className="text-gray-200">{ach}</span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ================= CONTACT ================= */
function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="flex flex-col items-center space-y-3 text-lg"> {/* Reduced space */}
        <a href="mailto:dattavadare1113@gmail.com" className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition"><FaEnvelope /> dattavadare1113@gmail.com</a>
        <a href="tel:+918459017837" className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition"><FaPhoneAlt /> +91 8459017837</a>
        <div className="flex items-center gap-3 text-gray-400"><FaMapMarkerAlt /> Hyderabad, India</div>
        <a href="https://www.instagram.com/datta_vadare?igsh=end4dnVkdTJ1cWpr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-pink-400 transition"><FaInstagram /> @datta_vadare</a>
        <a href="https://github.com/DattaVadare" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-white transition"><FaGithub /> GitHub</a>
        <a href="https://www.linkedin.com/in/dattatray-vadare-10b2b0256/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-blue-500 transition"><FaLinkedin /> LinkedIn</a>
      </div>
    </Section>
  );
}

/* ================= FOOTER ================= */
function Footer() {
  return (
    <footer className="py-4 text-center bg-white/10 backdrop-blur-md"> {/* Reduced py */}
      © {new Date().getFullYear()} Dattatray Vadare
    </footer>
  );
}