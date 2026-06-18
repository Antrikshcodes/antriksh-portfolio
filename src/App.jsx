import { Canvas } from "@react-three/fiber";
import { Stars, Float } from "@react-three/drei";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

function Globe() {
  
  return (
    <>
      <Float speed={2} rotationIntensity={2}>
        <mesh position={[0, -2.8, 0]}>
          <sphereGeometry args={[0.8, 64, 64]} />
          <meshStandardMaterial
  wireframe
  color="#94a3b8"
  transparent
  opacity={0.12}
/>
        </mesh>
      </Float>

      <Float speed={3} floatIntensity={3}>
        <mesh position={[2, -2.8, 0]}>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial
  color="#94a3b8"
  transparent
  opacity={0.4}
/>
        </mesh>
      </Float>

      <Float speed={4} floatIntensity={3}>
        <mesh position={[-2, -2.8, 0]}>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial
  color="#94a3b8"
  transparent
  opacity={0.4}
/>
        </mesh>
      </Float>

      <Float speed={5} floatIntensity={3}>
        <mesh position={[0, -1.4, 0]}>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial
  color="#94a3b8"
  transparent
  opacity={0.4}
/>
        </mesh>
      </Float>

      <Float speed={4} floatIntensity={3}>
        <mesh position={[0, -4.2, 0]}>
          <sphereGeometry args={[0.15, 32, 32]} />
          <meshStandardMaterial
  color="#94a3b8"
  transparent
  opacity={0.4}
/>
        </mesh>
      </Float>
    </>
  );
}

export default function App() {
  const [mousePosition, setMousePosition] = useState({
  x: 0,
  y: 0,
});
  const [loading, setLoading] = useState(true);
  const [openProject, setOpenProject] = useState(null);
  const titles = [
  "AI Engineer",
  "Robotics Developer",
  "Linux Enthusiast",
  "Future Founder",
];
const [projectCount, setProjectCount] = useState(0);
const [hoursCount, setHoursCount] = useState(0);
const [techCount, setTechCount] = useState(0);
useEffect(() => {
  const move = (e) => {
    setMousePosition({
      x: e.clientX,
      y: e.clientY,
    });
  };

  window.addEventListener("mousemove", move);

  return () =>
    window.removeEventListener("mousemove", move);
}, []);

useEffect(() => {
  const projectTimer = setInterval(() => {
    setProjectCount((prev) => (prev < 10 ? prev + 1 : prev));
  }, 120);

  const hoursTimer = setInterval(() => {
    setHoursCount((prev) => (prev < 500 ? prev + 10 : prev));
  }, 40);

  const techTimer = setInterval(() => {
    setTechCount((prev) => (prev < 8 ? prev + 1 : prev));
  }, 180);

  return () => {
    clearInterval(projectTimer);
    clearInterval(hoursTimer);
    clearInterval(techTimer);
  };
}, []);
const [currentTitle, setCurrentTitle] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentTitle(
      (prev) => (prev + 1) % titles.length
    );
  }, 2500);

  return () => clearInterval(interval);
}, []);
useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 2500);

  return () => clearTimeout(timer);
}, []);
  const skills = [
  {
    title: "Python",
    desc: "Building automation tools, scripts, problem-solving systems and AI foundations."
  },
  {
    title: "AI / ML",
    desc: "Learning machine learning, neural networks and intelligent software systems."
  },
  {
    title: "Robotics",
    desc: "Designing autonomous robots using sensors, motors and microcontrollers."
  },
  {
    title: "Linux",
    desc: "Ubuntu power user with terminal workflows, development tools and system management."
  },
  {
    title: "React",
    desc: "Creating modern responsive websites with animations and interactive UI."
  },
  {
    title: "Arduino",
    desc: "Building electronics projects using sensors, communication modules and actuators."
  },
];
  const projects = [
  {
    icon: "🤖",
    title: "Obstacle Avoiding Robot",
    desc: "Autonomous robot capable of real-time obstacle detection and navigation.",
    tech: [
      "Arduino UNO",
      "HC-SR04",
      "L298N",
      "Embedded C",
      "DC Motors",
      "Robotics"
    ],
    details:
      "Designed and built an autonomous robot that detects obstacles using ultrasonic sensing and intelligently changes direction without human intervention."
  },

  {
    icon: "🚀",
    title: "3D Portfolio Website",
    desc: "Interactive futuristic portfolio with animations and 3D elements.",
    tech: [
      "React",
      "Three.js",
      "Framer Motion",
      "Vite",
      "JavaScript",
      "UI/UX"
    ],
    details:
      "Developed a modern portfolio featuring smooth animations, interactive components and immersive visual experiences."
  },

  {
    icon: "🧠",
    title: "AI Assistant",
    desc: "Intelligent assistant focused on productivity and automation.",
    tech: [
      "Python",
      "AI",
      "Machine Learning",
      "Automation",
      "APIs",
      "NLP"
    ],
    details:
      "Building an AI-powered assistant capable of automating tasks, processing information and improving productivity."
  }
];
if (loading) {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#020617",
        color: "#00ffff",
      }}
    >
      <motion.h1
        animate={{
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        style={{
          fontSize: "2rem",
          letterSpacing: "4px",
        }}
      >
        INITIALIZING ANTRIKSH OS...
      </motion.h1>

      <div
        style={{
          width: "300px",
          height: "12px",
          marginTop: "30px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.1)",
          overflow: "hidden",
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.2 }}
          style={{
            height: "100%",
            background: "#00ffff",
          }}
        />
      </div>
    </div>
  );
}
  return (
  <>
    <div
      style={{
        position: "fixed",
        left: mousePosition.x - 150,
        top: mousePosition.y - 150,
        width: "300px",
        height: "300px",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(0,255,255,0.12), transparent 70%)",
        pointerEvents: "none",
        zIndex: -1,
        transition: "all 0.15s linear",
      }}
    />

    
      {/* Global Stars Background */}
      <Canvas
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -1,
        }}
        camera={{ position: [0, 0, 6] }}
      >
        <ambientLight intensity={2} />
        <Stars
          radius={300}
          depth={100}
          count={12000}
          factor={6}
          fade
        />
        <Globe />
      </Canvas>
      
      

      {/* Navbar */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-8 py-3">
          <ul className="flex gap-8 text-white">
            <li>
  <a
    href="#about"
    style={{
      transition: "0.3s",
    }}
  >
    About
  </a>
</li>

<li>
  <a
    href="#skills"
    style={{
      transition: "0.3s",
    }}
  >
    Skills
  </a>
</li>

<li>
  <a
    href="#projects"
    style={{
      transition: "0.3s",
    }}
  >
    Projects
  </a>
</li>

<li>
  <a
    href="#contact"
    style={{
      transition: "0.3s",
    }}
  >
    Contact
  </a>
</li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <div
            style={{
              color: "#00ffff",
              letterSpacing: "4px",
              marginBottom: "15px",
            }}
          >
            AI • ROBOTICS • SOFTWARE ENGINEERING
          </div>

          <h1
            className="glow-text"
            style={{
              fontSize: "clamp(3rem, 10vw, 8rem)",
              fontWeight: "900",
              letterSpacing: "8px",
              marginBottom: "20px",
            }}
          >
            ANTRIKSH
          </h1>
          
<div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
    marginTop: "50px",
  }}
>
  {["Python", "AI", "Linux", "React", "Arduino", "Robotics"].map(
    (tech) => (
      <motion.div
        key={tech}
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="glass-card"
        style={{
          padding: "10px 20px",
          borderRadius: "30px",
          color: "#00ffff",
          fontWeight: "bold",
        }}
      >
        {tech}
      </motion.div>
    )
  )}
</div>
          <motion.h2
  key={currentTitle}
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  style={{
    color: "#00ffff",
    marginBottom: "25px",
    fontSize: "2rem",
    minHeight: "50px",
  }}
>
  {titles[currentTitle]}
</motion.h2>

          <p
            style={{
              maxWidth: "750px",
              margin: "0 auto",
              color: "#cbd5e1",
              lineHeight: "1.8",
            }}
          >
            Passionate about Artificial Intelligence,
            Robotics, Linux and software development.
            Creating technology that solves real-world problems.
          </p>

          <div
            style={{
              marginTop: "40px",
              display: "flex",
              gap: "20px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
  className="glow-button"
  onClick={() =>
    document
      .getElementById("projects")
      .scrollIntoView({ behavior: "smooth" })
  }
  style={{
    padding: "15px 35px",
    borderRadius: "14px",
    border: "none",
    background: "#00ffff",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
  }}
>
  Explore Projects
</button>

            <button
  className="glow-button"
  onClick={() =>
    document
      .getElementById("contact")
      .scrollIntoView({ behavior: "smooth" })
  }
  style={{
    padding: "15px 35px",
    borderRadius: "14px",
    border: "1px solid #00ffff",
    background: "transparent",
    color: "#00ffff",
    cursor: "pointer",
  }}
>
  Contact Me
</button>
          </div>

          <div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "70px",
    marginTop: "70px",
    flexWrap: "wrap",
  }}
>
  <div className="glass-card" style={{ padding: "20px 40px" }}>
    <h2
      style={{
        color: "#00ffff",
        fontSize: "2.5rem",
      }}
    >
      {projectCount}+
    </h2>

    <p>Projects Built</p>
  </div>

  <div className="glass-card" style={{ padding: "20px 40px" }}>
    <h2
      style={{
        color: "#00ffff",
        fontSize: "2.5rem",
      }}
    >
      {hoursCount}+
    </h2>

    <p>Hours Learning</p>
  </div>

  <div className="glass-card" style={{ padding: "20px 40px" }}>
    <h2
      style={{
        color: "#00ffff",
        fontSize: "2.5rem",
      }}
    >
      {techCount}+
    </h2>

    <p>Technologies</p>
  </div>
</div>
        </motion.div>
      </section>

      {/* About */}
      <motion.section
  id="about"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h2 className="glow-text" style={{ fontSize: "4rem" }}>
          About Me
        </h2>

        <p
  style={{
    maxWidth: "900px",
    marginTop: "30px",
    lineHeight: "2",
    fontSize: "1.15rem",
    color: "#cbd5e1",
  }}
>
  Hello, I'm Antriksh, an aspiring AI Engineer,
  Robotics Developer and technology enthusiast from India.

  I am passionate about building intelligent systems,
  developing autonomous robots, exploring Linux and
  creating software that solves real-world problems.

  My journey began with curiosity about technology,
  which led me into programming, electronics,
  robotics and artificial intelligence.

  Today I focus on Python, AI/ML, Robotics,
  Linux and Full Stack Development while constantly
  building projects that help me grow as an engineer
  and innovator.

  My long-term vision is to combine Artificial
  Intelligence, Robotics and Software Engineering
  to create impactful products that improve lives
  and shape the future.
</p>
      </motion.section>

      {/* Skills */}
<motion.section
  id="skills"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  style={{
    minHeight: "100vh",
    padding: "100px 20px",
    textAlign: "center",
  }}
>
  <h2
    className="glow-text"
    style={{
      fontSize: "4rem",
      marginBottom: "20px",
    }}
  >
    Skills & Expertise
  </h2>

  <p
    style={{
      color: "#cbd5e1",
      maxWidth: "700px",
      margin: "0 auto 60px",
      lineHeight: "1.8",
    }}
  >
    Hover over each skill to explore my current focus areas
    and technical interests.
  </p>

  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "30px",
    }}
  >
    {skills.map((skill) => (
      <motion.div
        key={skill.title}
        whileHover={{
          scale: 1.08,
          y: -12,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
        }}
        className="glass-card"
        style={{
          width: "300px",
          padding: "35px",
          borderRadius: "24px",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <h3
          style={{
            color: "#00ffff",
            fontSize: "1.5rem",
            marginBottom: "15px",
          }}
        >
          {skill.title}
        </h3>

        <div
          style={{
            height: "2px",
            width: "60px",
            background: "#00ffff",
            marginBottom: "20px",
          }}
        />

        <p
          style={{
            color: "#cbd5e1",
            lineHeight: "1.8",
          }}
        >
          {skill.desc}
        </p>
      </motion.div>
    ))}
  </div>
</motion.section>
<section
  style={{
    minHeight: "70vh",
    padding: "100px 20px",
    textAlign: "center",
  }}
>
  <h2
    className="glow-text"
    style={{
      fontSize: "4rem",
      marginBottom: "60px",
    }}
  >
    Tech Stack
  </h2>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: "20px",
    }}
  >
    {[
      "Python",
      "React",
      "JavaScript",
      "Linux",
      "Git",
      "GitHub",
      "Arduino",
      "AI / ML",
      "HTML",
      "CSS",
    ].map((tech) => (
      <motion.div
        key={tech}
        whileHover={{
          scale: 1.1,
        }}
        className="glass-card"
        style={{
          padding: "20px 30px",
          borderRadius: "15px",
          color: "#00ffff",
          fontWeight: "bold",
        }}
      >
        {tech}
      </motion.div>
    ))}
  </div>
</section>
{/* Timeline */}
<section
  style={{
    minHeight: "100vh",
    padding: "100px 20px",
    textAlign: "center",
  }}
>
  <h2
    className="glow-text"
    style={{
      fontSize: "4rem",
      marginBottom: "70px",
    }}
  >
    My Journey
  </h2>

  <div
    style={{
      maxWidth: "900px",
      margin: "0 auto",
      position: "relative",
    }}
  >
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: 0,
        bottom: 0,
        width: "3px",
        background: "#00ffff",
        transform: "translateX(-50%)",
      }}
    />

    {[
      {
        year: "2024",
        title: "Started Programming",
        desc: "Began learning programming and exploring technology."
      },
      {
        year: "2025",
        title: "Python & Linux",
        desc: "Started Python development and daily Linux usage."
      },
      {
        year: "2026",
        title: "Robotics Projects",
        desc: "Built Arduino and robotics projects using sensors and motors."
      },
      {
        year: "2026",
        title: "AI & Web Development",
        desc: "Started learning AI, Machine Learning and React."
      },
      {
        year: "Future",
        title: "AI Engineer",
        desc: "Building intelligent systems and impactful products."
      }
    ].map((item, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{
          width: "45%",
          marginBottom: "60px",
          marginLeft: index % 2 === 0 ? "0" : "55%",
          padding: "25px",
          borderRadius: "20px",
        }}
        className="glass-card"
      >
        <h3 style={{ color: "#00ffff" }}>
          {item.year}
        </h3>

        <h4 style={{ marginTop: "10px" }}>
          {item.title}
        </h4>

        <p
          style={{
            marginTop: "15px",
            color: "#cbd5e1",
          }}
        >
          {item.desc}
        </p>
      </motion.div>
    ))}
  </div>
</section>
      {/* Projects */}
      <div
  className="glass-card"
  style={{
    maxWidth: "1000px",
    margin: "0 auto 80px auto",
    padding: "40px",
    borderRadius: "30px",
    textAlign: "left",
  }}
>
  <div
    style={{
      color: "#00ffff",
      marginBottom: "10px",
      letterSpacing: "2px",
    }}
  >
    FEATURED PROJECT
  </div>

  <h2
    style={{
      fontSize: "2.5rem",
      marginBottom: "20px",
    }}
  >
    🤖 Obstacle Avoiding Robot
  </h2>

  <p
    style={{
      color: "#cbd5e1",
      lineHeight: "1.8",
      marginBottom: "25px",
    }}
  >
    An autonomous robotics project that uses ultrasonic
    sensing, motor control and embedded programming to
    navigate around obstacles without human intervention.
  </p>

  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
    }}
  >
    {[
      "Arduino UNO",
      "HC-SR04",
      "L298N",
      "Robotics",
      "Embedded C",
    ].map((tech) => (
      <span
        key={tech}
        style={{
          padding: "8px 16px",
          borderRadius: "20px",
          background: "rgba(0,255,255,0.08)",
          border: "1px solid rgba(0,255,255,0.3)",
          color: "#00ffff",
        }}
      >
        {tech}
      </span>
    ))}
  </div>
</div>
      <motion.section
  id="projects"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
        style={{
          minHeight: "100vh",
          padding: "100px 20px",
          textAlign: "center",
        }}
      >
        <h2 className="glow-text" style={{ fontSize: "4rem" }}>
          Projects
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "30px",
            marginTop: "60px",
          }}
        >
          {projects.map((project) => (
  <motion.div
    key={project.title}
    whileHover={{
      scale: 1.05,
      y: -10,
    }}
    className="glass-card"
    style={{
      width: "340px",
      padding: "35px",
      borderRadius: "24px",
      cursor: "pointer",
    }}
    onClick={() =>
      setOpenProject(
        openProject === project.title
          ? null
          : project.title
      )
    }
  >
    <div style={{ fontSize: "3rem" }}>
      {project.icon}
    </div>

    <h3
      style={{
        color: "#00ffff",
        margin: "15px 0",
      }}
    >
      {project.title}
    </h3>

    <p>{project.desc}</p>
    <div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginTop: "15px",
  }}
>
  {project.tech.map((item) => (
    <span
      key={item}
      style={{
        padding: "6px 12px",
        borderRadius: "20px",
        background: "rgba(0,255,255,0.08)",
border: "1px solid rgba(0,255,255,0.3)",
boxShadow: "0 0 10px rgba(0,255,255,0.15)",
        color: "#00ffff",
        fontSize: "0.75rem",
fontWeight: "600",
letterSpacing: "0.5px",
      }}
    >
      {item}
    </span>
  ))}
</div>

    {openProject === project.title && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          marginTop: "20px",
          paddingTop: "15px",
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <p
          style={{
            color: "#cbd5e1",
            lineHeight: "1.8",
          }}
        >
          {project.details}
        </p>
      </motion.div>
    )}
  </motion.div>
))}
        </div>
      </motion.section>

      {/* Contact */}
      <motion.section
  id="contact"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
        style={{
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "40px",
        }}
      >
        <h2
  className="glow-text"
  style={{
    fontSize: "4rem",
    marginBottom: "20px",
  }}
>
  Contact Me
</h2>

<p
  style={{
    color: "#cbd5e1",
    marginBottom: "50px",
    maxWidth: "700px",
  }}
>
  Interested in collaborating, discussing technology,
  AI, robotics or future opportunities? Feel free to connect.
</p>

<div
  style={{
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "25px",
  }}
>
  <a
  href="mailto:antriksh.codes@gmail.com"
  style={{
    textDecoration: "none",
    color: "white",
  }}
>
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="glass-card"
    style={{
      width: "280px",
      padding: "25px",
      borderRadius: "20px",
    }}
  >
    <h3 style={{ color: "#00ffff" }}>
      📧 Email
    </h3>

    <p style={{ marginTop: "15px" }}>
      antriksh.codes@gmail.com
    </p>
  </motion.div>
</a>

  <a
  href="https://github.com/Antrikshcodes"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    textDecoration: "none",
    color: "white",
  }}
>
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="glass-card"
    style={{
      width: "280px",
      padding: "25px",
      borderRadius: "20px",
      cursor: "pointer",
    }}
  >
    <h3 style={{ color: "#00ffff" }}>
      💻 GitHub
    </h3>

    <p style={{ marginTop: "15px" }}>
      View My Projects
    </p>
  </motion.div>
</a>

  <a
  href="https://www.linkedin.com/in/Antriksh."
  target="_blank"
  rel="noopener noreferrer"
  style={{
    textDecoration: "none",
    color: "white",
  }}
>
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="glass-card"
    style={{
      width: "280px",
      padding: "25px",
      borderRadius: "20px",
      cursor: "pointer",
    }}
  >
    <h3 style={{ color: "#00ffff" }}>
      🔗 LinkedIn
    </h3>

    <p style={{ marginTop: "15px" }}>
      Connect With Me
    </p>
  </motion.div>
</a>
</div>
      </motion.section>
      <footer
  style={{
    textAlign: "center",
    padding: "40px",
    color: "#94a3b8",
    borderTop: "1px solid rgba(255,255,255,0.1)",
  }}
>
  <p>© 2026 Antriksh. Built with React, Three.js & Framer Motion.</p>

  <p
    style={{
      marginTop: "10px",
      color: "#00ffff",
    }}
  >
    AI • Robotics • Software Engineering
    
  </p>
</footer>
    </>
  );
}