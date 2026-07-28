import { useEffect, useMemo, useState } from "react";
import "./App.css";
import profileImage from "./assets/profile.jpg";

/* =========================================================
   PROJECTS
========================================================= */

const projects = [
  {
    title: "AI Assignment Grading System",
    category: "Artificial Intelligence",
    type: "AI / NLP / Education Technology",
    description:
      "An AI-powered academic assessment platform designed to support lecturers in evaluating student assignments using marking guides, rubrics, intelligent evaluation workflows, and automated feedback.",
    technologies: [
      "Python",
      "Artificial Intelligence",
      "Machine Learning",
      "NLP",
      "LLM",
      "Streamlit",
    ],
    highlights: [
      "AI-assisted assignment evaluation",
      "Marking guide and rubric workflows",
      "Student submission processing",
      "Academic assessment support",
    ],
    status: "Developed",
    linkType: "GitHub",
  },

  {
    title: "Phishing Email Detection System",
    category: "Machine Learning",
    type: "NLP / Cybersecurity / Classification",
    description:
      "A machine learning and natural language processing system that analyzes email content and classifies messages as phishing or legitimate using TF-IDF feature extraction and multiple machine learning algorithms.",
    technologies: [
      "Python",
      "NLP",
      "TF-IDF",
      "Scikit-learn",
      "Machine Learning",
      "Streamlit",
    ],
    highlights: [
      "Phishing and legitimate email classification",
      "TF-IDF text feature extraction",
      "Multiple machine learning algorithms",
      "Interactive Streamlit application",
    ],
    status: "Developed",
    linkType: "GitHub",
  },

  {
    title: "Makeup Transfer System",
    category: "Computer Vision",
    type: "Computer Vision / Deep Learning",
    description:
      "A computer vision and deep learning project focused on transferring makeup styles between facial images. The project explores image-to-image transformation and continues to be improved for better performance across diverse skin tones.",
    technologies: [
      "Python",
      "PyTorch",
      "Computer Vision",
      "Deep Learning",
      "Image Processing",
    ],
    highlights: [
      "Facial makeup transfer",
      "Image-to-image transformation",
      "Deep learning experimentation",
      "Improving performance across diverse skin tones",
    ],
    status: "Developed",
    linkType: "GitHub",
  },

  {
    title: "Smart Emergency Response Platform",
    category: "Web Development",
    type: "Django / Emergency Response / GPS",
    description:
      "A smart emergency reporting and dispatch platform designed to help users report emergencies while providing relevant location information to support faster and more effective response.",
    technologies: [
      "Python",
      "Django",
      "GPS",
      "SQLite",
      "Web Development",
    ],
    highlights: [
      "Emergency incident reporting",
      "Location-aware emergency information",
      "Emergency type and severity classification",
      "Smart reporting workflow",
    ],
    status: "Live Demo",
    linkType: "Live",
    liveUrl: "https://smart-emergency-response-platform.onrender.com",
  },

  {
    title: "RAG Past Questions AI Agent",
    category: "Generative AI",
    type: "RAG / LLM / NLP",
    description:
      "A Retrieval-Augmented Generation system designed to store, retrieve, and answer questions from past examination papers. The system combines semantic search with AI-generated responses and supports filtering by academic information.",
    technologies: [
      "Python",
      "RAG",
      "LLM",
      "NLP",
      "ChromaDB",
      "Streamlit",
      "Groq",
    ],
    highlights: [
      "Past question ingestion",
      "Semantic document retrieval",
      "AI-powered question answering",
      "Academic question filtering",
    ],
    status: "Developed",
    linkType: "GitHub",
  },

  {
    title: "Movie Recommendation System",
    category: "Machine Learning",
    type: "Recommendation Systems / Data Science",
    description:
      "A movie recommendation system exploring both content-based filtering and neural recommendation approaches to provide personalized movie suggestions based on user and item information.",
    technologies: [
      "Python",
      "Machine Learning",
      "Neural Networks",
      "Data Science",
      "Recommendation Systems",
    ],
    highlights: [
      "Content-based recommendation",
      "Neural recommendation approach",
      "Personalized movie suggestions",
      "Recommendation system experimentation",
    ],
    status: "Developed",
    linkType: "GitHub",
  },

  {
    title: "COVID-19 Trends Analysis",
    category: "Data Science",
    type: "Data Analysis / Visualization",
    description:
      "A data analysis project that explores historical COVID-19 results and trends through data cleaning, processing, analysis, visualization, and interpretation of historical patterns.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Analysis",
      "Data Visualization",
    ],
    highlights: [
      "Historical COVID-19 data analysis",
      "Data cleaning and processing",
      "Trend exploration",
      "Data visualization",
    ],
    status: "Developed",
    linkType: "GitHub",
  },

  {
    title: "AI Music Generation",
    category: "Generative AI",
    type: "AI / Music / Markov Models",
    description:
      "An experimental AI music generation project that explores the creation of musical sequences using probabilistic Markov models and MIDI-based musical data.",
    technologies: [
      "Python",
      "Artificial Intelligence",
      "Markov Models",
      "MIDI",
      "Music Generation",
    ],
    highlights: [
      "AI-generated musical sequences",
      "Probabilistic modeling",
      "Markov chain experimentation",
      "MIDI-based music generation",
    ],
    status: "Developed",
    linkType: "GitHub",
  },

  {
    title: "Computer Science FAQ Chatbot",
    category: "NLP & Chatbots",
    type: "NLP / Chatbot / Education",
    description:
      "A chatbot designed to answer frequently asked questions related to Computer Science topics, providing users with quick access to structured academic information.",
    technologies: [
      "Python",
      "NLP",
      "Chatbot",
      "Artificial Intelligence",
    ],
    highlights: [
      "Computer Science FAQ responses",
      "Natural language interaction",
      "Academic information support",
      "Conversational interface",
    ],
    status: "Developed",
    linkType: "GitHub",
  },

  {
    title: "Spam & Ham Classification",
    category: "Machine Learning",
    type: "NLP / Text Classification",
    description:
      "A machine learning classification system that determines whether text messages are spam or legitimate ham messages using natural language processing and classification techniques.",
    technologies: [
      "Python",
      "Machine Learning",
      "NLP",
      "Scikit-learn",
      "Text Classification",
    ],
    highlights: [
      "Spam message detection",
      "Ham message classification",
      "Natural language processing",
      "Machine learning classification",
    ],
    status: "Developed",
    linkType: "GitHub",
  },

  {
    title: "Real-Time Object Detection & Tracking",
    category: "Computer Vision",
    type: "Computer Vision / Object Detection",
    description:
      "A computer vision project focused on detecting and tracking objects in real-time video streams, exploring practical applications of visual recognition and tracking.",
    technologies: [
      "Python",
      "OpenCV",
      "Computer Vision",
      "Object Detection",
      "Object Tracking",
    ],
    highlights: [
      "Real-time object detection",
      "Video processing",
      "Object tracking",
      "Computer vision experimentation",
    ],
    status: "Developed",
    linkType: "GitHub",
  },

  {
    title: "Cartoonization System",
    category: "Computer Vision",
    type: "Image Processing / Computer Vision",
    description:
      "An image processing and computer vision project that transforms ordinary images into cartoon-style visual outputs using image filtering and visual processing techniques.",
    technologies: [
      "Python",
      "OpenCV",
      "Computer Vision",
      "Image Processing",
    ],
    highlights: [
      "Image cartoonization",
      "Image filtering",
      "Computer vision processing",
      "Visual transformation",
    ],
    status: "Developed",
    linkType: "GitHub",
  },

  {
    title: "Al-Maymun Islamic Institute Website",
    category: "Web Development",
    type: "Educational Website / Frontend Development",
    description:
      "A professional educational website created for Al-Maymun Islamic Institute, providing information about academic programs, lectures, publications, library resources, registration, and contact information.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Web Design",
    ],
    highlights: [
      "Educational institution website",
      "Programs and course information",
      "Lectures and publications",
      "Registration and contact pages",
    ],
    status: "Developed",
    linkType: "GitHub",
  },
];

/* =========================================================
   SKILLS
========================================================= */

const skillGroups = [
  {
    title: "Artificial Intelligence",
    description:
      "Exploring intelligent systems, AI-powered applications, and practical solutions that use technology to solve real-world problems.",
    skills: [
      "Artificial Intelligence",
      "Generative AI",
      "LLM Applications",
      "RAG Systems",
      "AI Applications",
    ],
  },

  {
    title: "Machine Learning",
    description:
      "Building and experimenting with machine learning systems for classification, prediction, recommendation, and intelligent decision-making.",
    skills: [
      "Machine Learning",
      "Scikit-learn",
      "Classification",
      "Recommendation Systems",
      "Model Evaluation",
    ],
  },

  {
    title: "Data Science",
    description:
      "Working with data to clean, analyze, visualize, and extract meaningful insights that can support better understanding and decisions.",
    skills: [
      "Data Science",
      "Data Analysis",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Visualization",
    ],
  },

  {
    title: "Computer Vision",
    description:
      "Exploring systems that process images and video for detection, tracking, transformation, and visual understanding.",
    skills: [
      "Computer Vision",
      "OpenCV",
      "PyTorch",
      "Image Processing",
      "Object Detection",
      "Object Tracking",
    ],
  },

  {
    title: "Natural Language Processing",
    description:
      "Working with text-based systems including classification, chatbots, information retrieval, and language-focused AI applications.",
    skills: [
      "NLP",
      "TF-IDF",
      "Text Classification",
      "Chatbots",
      "Information Retrieval",
    ],
  },

  {
    title: "Application Development",
    description:
      "Turning technical ideas into usable applications and web experiences using modern development tools and frameworks.",
    skills: [
      "Python",
      "Django",
      "Streamlit",
      "React",
      "JavaScript",
      "HTML",
      "CSS",
    ],
  },
];

/* =========================================================
   EXPERIENCE
========================================================= */

const experiences = [
  {
    period: "Practical Experience",
    organization: "ICT Environment",
    title: "ICT Internship Experience",
    description:
      "Approximately two years of practical ICT experience, gaining exposure to technology environments, troubleshooting, software, systems, digital tools, and different areas of technical work.",
    tags: [
      "ICT",
      "Technical Support",
      "Technology",
      "Troubleshooting",
      "Problem Solving",
    ],
  },

  {
    period: "Continuous Development",
    organization: "Self-Learning & Projects",
    title: "AI, Machine Learning & Data Science",
    description:
      "Continuous self-learning and practical project development focused on Artificial Intelligence, Machine Learning, Data Science, Computer Vision, NLP, Generative AI, and software development.",
    tags: [
      "AI",
      "Machine Learning",
      "Data Science",
      "Computer Vision",
      "NLP",
    ],
  },

  {
    period: "Academic Development",
    organization: "Artificial Intelligence Technology",
    title: "Artificial Intelligence Technology Student",
    description:
      "Academic development focused on Artificial Intelligence, programming, machine learning, data science, computer vision, natural language processing, and practical technology projects.",
    tags: [
      "Artificial Intelligence",
      "Python",
      "Programming",
      "Machine Learning",
      "Data Science",
    ],
  },
];

/* =========================================================
   MAIN APP
========================================================= */

function App() {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }

    return projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <div className="app">
      {/* Animated Background */}
      <div className="background-grid"></div>
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Tommy<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="https://wa.me/2347054281559"
          target="_blank"
          rel="noreferrer"
          className="nav-contact"
        >
          Let's Talk
        </a>
      </nav>

      {/* Hero */}
      <section className="hero section" id="home">
        <div className="hero-content reveal">
          <p className="eyebrow">
            AI • MACHINE LEARNING • DATA SCIENCE
          </p>

          <h1>
            Building Intelligent
            <span> Solutions for Real-World Problems.</span>
          </h1>

          <p className="hero-description">
            I'm <strong>Mustapha Tiamiyu</strong>, an Artificial
            Intelligence Technology professional focused on Artificial
            Intelligence, Machine Learning, Data Science, Computer Vision,
            and practical software development.
          </p>

          <div className="status-badge">
            <span className="status-dot"></span>
            Open to Internships & Remote Opportunities
          </div>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work
            </a>

            <a href="#contact" className="secondary-button">
              Let's Connect
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>5+</strong>
              <span>Years Learning & Building</span>
            </div>

            <div>
              <strong>2</strong>
              <span>Years ICT Experience</span>
            </div>

            <div>
              <strong>{projects.length}+</strong>
              <span>Projects & Experiments</span>
            </div>
          </div>
        </div>

        {/* Animated AI Visual */}
        <div className="hero-visual reveal">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="ai-core">
            <div className="core-inner">
              <span>AI</span>
            </div>
          </div>

          <div className="floating-card card-python">
            <span>🐍</span>
            Python
          </div>

          <div className="floating-card card-ml">
            <span>🧠</span>
            Machine Learning
          </div>

          <div className="floating-card card-data">
            <span>📊</span>
            Data Science
          </div>

          <div className="floating-card card-cv">
            <span>👁</span>
            Computer Vision
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section about-section" id="about">
        <div className="section-heading reveal">
          <p className="eyebrow">01 — ABOUT ME</p>

          <h2>
            A Technology Journey Built on
            <span className="gradient-text">
              {" "}
              Curiosity & Consistency.
            </span>
          </h2>

          <p>
            My journey has been shaped by self-learning, experimentation,
            academic development, practical ICT experience, and a genuine
            interest in understanding how technology can solve real
            problems.
          </p>
        </div>

        <div className="about-grid">
          {/* Smaller Profile Picture */}
          <div className="about-visual reveal">
            <div className="photo-container">
              <img
                src={profileImage}
                alt="Mustapha Tiamiyu"
                className="profile-image"
              />
            </div>

            <div className="about-floating-card">
              <strong>AI</strong>
              <span>Building with intelligence</span>
            </div>
          </div>

          {/* About Text */}
          <div className="about-text reveal">
            <p>
              I am <strong>Mustapha Tiamiyu</strong>, an Artificial
              Intelligence Technology student with a growing professional
              focus on{" "}
              <strong>
                AI Engineering, Machine Learning, Data Science, and
                Computer Vision.
              </strong>
            </p>

            <p>
              My technology journey spans more than{" "}
              <strong>5 years</strong>. During this period, I have
              continuously taught myself, explored new technologies,
              studied technical concepts, built projects, experimented
              with models, and developed practical solutions.
            </p>

            <p>
              Alongside my self-learning journey, I gained approximately{" "}
              <strong>2 years of practical ICT experience</strong>. This
              experience exposed me to real-world technology environments
              and helped me develop a stronger understanding of technical
              problem-solving, systems, digital tools, and practical
              workflows.
            </p>

            <p>
              Over time, my interests have become increasingly focused on
              artificial intelligence and data-driven technologies. I enjoy
              working with data, developing machine learning models,
              exploring computer vision, experimenting with NLP, and
              building applications that turn technical concepts into
              useful solutions.
            </p>

            <p>
              I consider myself a{" "}
              <strong>problem solver and critical thinker</strong>. I
              enjoy understanding why something works, why it fails, and
              how it can be improved. My approach is strongly influenced
              by curiosity, experimentation, persistence, and continuous
              learning.
            </p>

            <div className="about-highlights">
              <div>
                <span>01</span>
                <strong>Learn</strong>
                <p>Continuously developing technical knowledge.</p>
              </div>

              <div>
                <span>02</span>
                <strong>Build</strong>
                <p>Turning concepts into practical projects.</p>
              </div>

              <div>
                <span>03</span>
                <strong>Improve</strong>
                <p>Testing, learning, and refining solutions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GitHub */}
      <section className="section github-section" id="github">
        <div className="github-container reveal">
          <div className="github-content">
            <p className="eyebrow">MY CODE & PROJECTS</p>

            <h2>Explore My Work on GitHub.</h2>

            <p>
              Explore my collection of projects, experiments, source
              code, and continuous learning journey in Artificial
              Intelligence, Machine Learning, Data Science, Computer
              Vision, and software development.
            </p>

            <a
              href="https://github.com/Tommy278710"
              target="_blank"
              rel="noreferrer"
              className="github-button"
            >
              Visit My GitHub <span>↗</span>
            </a>
          </div>

          <div className="github-visual">
            <div className="github-icon">&lt;/&gt;</div>
            <div className="github-code-line"></div>
            <div className="github-code-line short"></div>
            <div className="github-code-line"></div>
          </div>
        </div>
      </section>

      {/* What I Do */}
      <section className="section services-section">
        <div className="section-heading reveal">
          <p className="eyebrow">WHAT I DO</p>

          <h2>Areas Where I Build & Explore.</h2>

          <p>
            My work sits at the intersection of artificial intelligence,
            machine learning, data, computer vision, and practical
            software development.
          </p>
        </div>

        <div className="services-grid">
          <article className="service-card reveal">
            <span className="service-number">01</span>
            <div className="service-icon">AI</div>
            <h3>Artificial Intelligence</h3>
            <p>
              Exploring intelligent systems and AI-powered applications
              that can automate tasks, process information, and support
              better decision-making.
            </p>
          </article>

          <article className="service-card reveal">
            <span className="service-number">02</span>
            <div className="service-icon">ML</div>
            <h3>Machine Learning</h3>
            <p>
              Developing and experimenting with machine learning models
              for classification, prediction, recommendation, and
              intelligent decision systems.
            </p>
          </article>

          <article className="service-card reveal">
            <span className="service-number">03</span>
            <div className="service-icon">DS</div>
            <h3>Data Science</h3>
            <p>
              Working with data through cleaning, analysis, visualization,
              feature engineering, and model evaluation to discover useful
              insights.
            </p>
          </article>

          <article className="service-card reveal">
            <span className="service-number">04</span>
            <div className="service-icon">CV</div>
            <h3>Computer Vision</h3>
            <p>
              Building and experimenting with systems that process images
              and video for detection, tracking, transformation, and
              visual understanding.
            </p>
          </article>

          <article className="service-card reveal">
            <span className="service-number">05</span>
            <div className="service-icon">NLP</div>
            <h3>NLP & Generative AI</h3>
            <p>
              Exploring natural language processing, chatbots, retrieval
              systems, text classification, and generative AI
              applications.
            </p>
          </article>

          <article className="service-card reveal">
            <span className="service-number">06</span>
            <div className="service-icon">WEB</div>
            <h3>Application Development</h3>
            <p>
              Turning AI and data-driven ideas into usable applications
              using tools such as Django, Streamlit, React, JavaScript,
              HTML, and CSS.
            </p>
          </article>
        </div>
      </section>

      {/* Skills */}
      <section className="section skills-section" id="skills">
        <div className="section-heading reveal">
          <p className="eyebrow">MY TOOLKIT</p>

          <h2>Skills & Technologies.</h2>

          <p>
            A growing technical toolkit developed through academic
            learning, self-study, practical projects, and continuous
            experimentation.
          </p>
        </div>

        <div className="skill-groups">
          {skillGroups.map((group, index) => (
            <article
              className="skill-group reveal"
              key={group.title}
            >
              <div className="skill-group-header">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{group.title}</h3>
              </div>

              <p>{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section
        className="section experience-section"
        id="experience"
      >
        <div className="section-heading reveal">
          <p className="eyebrow">MY JOURNEY</p>

          <h2>Experience & Development.</h2>

          <p>
            My experience combines practical ICT exposure, academic
            growth, continuous self-learning, and hands-on project
            development.
          </p>
        </div>

        <div className="timeline">
          {experiences.map((experience, index) => (
            <div
              className="timeline-item reveal"
              key={experience.title}
            >
              <div className="timeline-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="timeline-content">
                <div className="timeline-top">
                  <span className="timeline-period">
                    {experience.period}
                  </span>

                  <span className="timeline-organization">
                    {experience.organization}
                  </span>
                </div>

                <h3>{experience.title}</h3>

                <p>{experience.description}</p>

                <div className="timeline-tags">
                  {experience.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        className="section projects-section"
        id="projects"
      >
        <div className="section-heading reveal">
          <p className="eyebrow">SELECTED WORK</p>

          <h2>
            Projects That
            <span className="gradient-text">
              {" "}
              Tell My Story.
            </span>
          </h2>

          <p>
            From machine learning and data analysis to computer vision,
            generative AI, NLP, and web development, these projects
            represent my journey of learning by building.
          </p>
        </div>

        <div className="project-summary reveal">
          <div>
            <strong>{projects.length}+</strong>
            <span>Projects & Experiments</span>
          </div>

          <div>
            <strong>6+</strong>
            <span>AI & ML Areas</span>
          </div>

          <div>
            <strong>5+</strong>
            <span>Years Learning</span>
          </div>
        </div>

        <div className="filter-container reveal">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article
              className="project-card reveal"
              key={project.title}
            >
              <div className="project-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="project-category">
                {project.category}
              </div>

              <h3>{project.title}</h3>

              <p className="project-type">
                {project.type}
              </p>

              <p>{project.description}</p>

              <div className="project-highlights">
                {project.highlights.map((highlight) => (
                  <span key={highlight}>
                    ✓ {highlight}
                  </span>
                ))}
              </div>

              <div className="technology-list">
                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              {project.linkType === "Live" ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View Live Project <span>↗</span>
                </a>
              ) : (
                <a
                  href="https://github.com/Tommy278710"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub <span>↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Strengths */}
      <section className="section strengths-section">
        <div className="section-heading reveal">
          <p className="eyebrow">WHAT I BRING</p>

          <h2>Why Work With Me?</h2>

          <p>
            I bring curiosity, technical growth, problem-solving ability,
            critical thinking, and a willingness to keep learning.
          </p>
        </div>

        <div className="strengths-grid">
          <div className="strength-card reveal">
            <span>01</span>

            <h3>Problem Solving</h3>

            <p>
              I enjoy breaking complex problems into smaller, manageable
              parts and developing practical solutions.
            </p>
          </div>

          <div className="strength-card reveal">
            <span>02</span>

            <h3>Critical Thinking</h3>

            <p>
              I approach challenges analytically, evaluate different
              possibilities, and continuously look for better solutions.
            </p>
          </div>

          <div className="strength-card reveal">
            <span>03</span>

            <h3>Continuous Learning</h3>

            <p>
              Technology evolves quickly, and I actively learn new
              concepts, tools, and techniques to improve my capabilities.
            </p>
          </div>

          <div className="strength-card reveal">
            <span>04</span>

            <h3>Adaptability</h3>

            <p>
              My experience across AI, data science, computer vision, web
              development, and ICT has taught me to adapt to different
              technical challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        className="section contact-section"
        id="contact"
      >
        <div className="contact-container reveal">
          <p className="eyebrow">LET'S CONNECT</p>

          <h2>
            Have an Opportunity or Project in Mind?
          </h2>

          <p>
            I'm open to internships, remote opportunities,
            collaborations, and interesting projects where I can learn,
            contribute, and build meaningful technology.
          </p>

          <div className="contact-buttons">
            <a
              href="https://wa.me/2347054281559"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              Chat on WhatsApp
            </a>

            <a
              href="tel:+2349031954469"
              className="secondary-button"
            >
              Call Me
            </a>
          </div>

          <div className="contact-details">
            <div>
              <span>Phone</span>
              <strong>0903 195 4469</strong>
            </div>

            <div>
              <span>WhatsApp</span>
              <strong>0705 428 1559</strong>
            </div>

            <div>
              <span>Status</span>
              <strong>Open to Opportunities</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/2347054281559?text=Hello%20Tommy%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect."
        target="_blank"
        rel="noreferrer"
        className="whatsapp-button"
        aria-label="Chat with me on WhatsApp"
      >
        <span>◉</span>
      </a>

      {/* Footer */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Mustapha Tiamiyu. Built with
          passion, curiosity, and technology.
        </p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;