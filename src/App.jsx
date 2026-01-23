import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { Sun, Moon, Github, Linkedin, Mail, Phone, Menu, X, Code, Layout, GitBranch, Database, Terminal, Figma, Shield, Award, GraduationCap, Briefcase, Zap, Rocket, Star, Palette, Layers, GitPullRequest, Cloud, Server, Settings, Monitor } from 'lucide-react';

// Create a Theme Context
const ThemeContext = createContext();

// Theme Provider Component
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Initialize theme from localStorage or default to 'dark'
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark'; // Default to 'dark'
    }
    return 'dark';
  });

  useEffect(() => {
    // Apply theme class to body
    if (typeof window !== 'undefined') {
      document.body.classList.remove('light', 'dark');
      document.body.classList.add(theme);
      localStorage.setItem('theme', theme);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom Hook to use Theme
const useTheme = () => useContext(ThemeContext);

// Shery.js Loader and Initializer (Conceptual)
const useShery = (selector, effect, options = {}) => {
  const elementRef = useRef(null);

  useEffect(() => {
    // Ensure Shery is loaded and element exists
    if (window.Shery && elementRef.current) {
      try {
        if (effect === 'makeMagnet') {
          window.Shery.makeMagnet(elementRef.current, options);
        }
        // Add more Shery effects here as needed
      } catch (error) {
        console.error("Shery.js effect failed for element:", elementRef.current, error);
      }
    }
  }, [selector, effect, options]);

  return elementRef;
};

// Starry Background Component
const StarryBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const stars = [];
    const numStars = 200; 
    const numShootingStars = 5; 

    // Create static stars
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random(),
        speed: Math.random() * 0.05 + 0.01 
      });
    }

    
    const shootingStars = [];
    for (let i = 0; i < numShootingStars; i++) {
      shootingStars.push(createShootingStar());
    }

    function createShootingStar() {
      return {
        x: Math.random() * canvas.width * 2 - canvas.width, 
        y: Math.random() * canvas.height * 0.5,
        length: Math.random() * 200 + 100,
        speed: Math.random() * 5 + 2,
        alpha: 1,
        fade: 0.02,
        angle: Math.PI / 4 + (Math.random() * Math.PI / 8 - Math.PI / 16) 
      };
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      
      stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.fill();

        // Twinkle effect
        star.alpha += star.speed;
        if (star.alpha > 1) {
          star.alpha = 1;
          star.speed *= -1;
        } else if (star.alpha < 0) {
          star.alpha = 0;
          star.speed *= -1;
        }
      });

      
      shootingStars.forEach((sStar, index) => {
        ctx.beginPath();
        ctx.moveTo(sStar.x, sStar.y);
        ctx.lineTo(
          sStar.x + Math.cos(sStar.angle) * sStar.length,
          sStar.y + Math.sin(sStar.angle) * sStar.length
        );
        ctx.strokeStyle = `rgba(255, 255, 255, ${sStar.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        sStar.x += Math.cos(sStar.angle) * sStar.speed;
        sStar.y += Math.sin(sStar.angle) * sStar.speed;
        sStar.alpha -= sStar.fade;

        
        if (sStar.alpha <= 0) {
          shootingStars[index] = createShootingStar();
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none"
    ></canvas>
  );
};


// Main App Component
const App = () => {
  const { theme, toggleTheme } = useTheme();
  const [isNavOpen, setIsNavOpen] = useState(false);

  const navRef = useRef(null); 

  
  useEffect(() => {
    
    if (window.gsap) {
      if (isNavOpen) {
        window.gsap.to(navRef.current, { x: 0, duration: 0.3, ease: 'power3.out' });
      } else {
        window.gsap.to(navRef.current, { x: '100%', duration: 0.3, ease: 'power3.in' });
      }
    }
  }, [isNavOpen]);

  // Smooth scroll function
  const scrollToSection = (id) => {
    
    if (window.gsap && window.ScrollToPlugin) { 
      window.gsap.to(window, {
        duration: 1,
        scrollTo: { y: `#${id}`, offsetY: 70 }, 
        ease: 'power2.inOut',
      });
      setIsNavOpen(false); 
    } else {
      
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      setIsNavOpen(false);
    }
  };

  // Shery.js mouse follower for the entire body
  useEffect(() => {
    if (window.Shery) {
      try {
        window.Shery.mouseFollower({
          skew: true,
          ease: "cubic-bezier(0.23, 1, 0.320, 1)",
          duration: 1,
        });
      } catch (error) {
        console.error("Shery.js mouseFollower failed:", error);
      }
    }
  }, []); // Run once on mount


  return (
    <div className="min-h-screen font-inter bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-500 relative overflow-hidden">
      <StarryBackground /> {/* Add the starry background */}

      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-[var(--bg-secondary)] shadow-md z-50 py-4 px-6 md:px-12 flex justify-between items-center rounded-b-lg">
        <div className="text-2xl font-bold text-[var(--text-accent)]">
          RADHIKA DUBEY
        </div>
        <nav className="hidden md:flex space-x-8">
          {['home', 'about', 'skills', 'projects', 'certifications', 'contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors duration-300 relative group text-lg font-medium"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[var(--text-accent)] group-hover:w-full transition-all duration-300"></span>
            </button>
          ))}
        </nav>
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-[var(--bg-tertiary)] hover:bg-[var(--bg-accent)] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--text-accent)]"
            aria-label="Toggle day/night theme"
          >
            {theme === 'light' ? (
              <Moon className="w-6 h-6 text-gray-700" />
            ) : (
              <Sun className="w-6 h-6 text-yellow-400" />
            )}
          </button>
          <button
            className="md:hidden p-2 rounded-md text-[var(--text-primary)] hover:bg-[var(--bg-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--text-accent)]"
            onClick={() => setIsNavOpen(!isNavOpen)}
            aria-label="Open navigation menu"
          >
            {isNavOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      <div
        ref={navRef}
        className={`fixed top-0 right-0 h-full w-3/4 bg-[var(--bg-secondary)] shadow-lg z-40 transform translate-x-full transition-transform duration-300 ease-in-out md:hidden flex flex-col pt-24 px-8 space-y-6 rounded-l-lg ${isNavOpen ? 'translate-x-0' : ''}`}
      >
        {['home', 'about', 'skills', 'projects', 'certifications', 'contact'].map((item) => (
          <button
            key={item}
            onClick={() => scrollToSection(item)}
            className="text-[var(--text-primary)] hover:text-[var(--text-accent)] text-xl font-medium py-2 rounded-md hover:bg-[var(--bg-accent)] transition-colors duration-200"
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="relative z-10 pt-24"> {/* Ensure main content is above canvas */}
        {/* Hero Section */}
        <section id="home" className="min-h-[calc(100vh-6rem)] flex flex-col items-center justify-center text-center p-6 md:p-12">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-[var(--text-accent)] leading-tight">
              <span className="block animate-fade-in-up delay-0">Hi, I'm Radhika Dubey</span>
            </h1>
            <p className="text-xl md:text-3xl text-[var(--text-primary)] mb-8 animate-fade-in-up delay-100">
              A passionate Frontend Developer building intuitive web applications.
            </p>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-[var(--primary-color)] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-fade-in-up delay-200 magnetic-button"
            >
              View My Work
            </button>
          </div>
        </section>

        {/* About Section */}
        <AboutSection />

        {/* Skills Section */}
        <SkillsSection />

        {/* Projects Section */}
        <ProjectsSection />

        {/* Certifications Section */}
        <section id="certifications" className="py-16 px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-[var(--text-accent)] animate-fade-in-up">Certifications</h2>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <CertificationCard
              title="WEB DEVELOPMENT CERTIFICATION, UDEMY"
              description="Completed a comprehensive course covering core web development skills."
              technologies={['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Git', 'GitHub']}
              date="Jan 2025"
              icon={<Award className="w-8 h-8 text-[var(--text-accent)]" />}
            />
            <CertificationCard
              title="Introduction to Cybersecurity, Cisco Networking Academy"
              description="Gained foundational knowledge in cybersecurity concepts like threats, attacks, and secure practices."
              technologies={['Cybersecurity Tools', 'Networking Basics']}
              date="March 2025"
              icon={<Shield className="w-8 h-8 text-[var(--text-accent)]" />}
            />
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-[var(--text-primary)] text-sm bg-[var(--bg-secondary)] rounded-t-lg shadow-inner">
        <p>&copy; {new Date().getFullYear()} Radhika Dubey. All rights reserved.</p>
      </footer>
    </div>
  );
};

// About Section Component
const AboutSection = () => {
    const aboutRef = useRef(null);

    useEffect(() => {
        if (window.gsap && window.ScrollTrigger) {
            window.gsap.fromTo(aboutRef.current,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: aboutRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        }
    }, []);

    return (
        <section id="about" className="py-16 px-6 md:px-12 bg-[var(--bg-secondary)] rounded-xl mx-4 md:mx-12 mb-12 shadow-lg">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-[var(--text-accent)] animate-fade-in-up">About Me</h2>
            <div ref={aboutRef} className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <div className="text-lg text-[var(--text-primary)] space-y-6 animate-fade-in-up delay-100">
                    <h3 className="text-2xl font-semibold text-[var(--text-accent)]">Passionate Web Developer & Tech Creator</h3>
                    <p>
                        "Pursuing an entry-level Frontend Developer role to leverage my proficiency in HTML, CSS, JavaScript, and React.js for developing
                        intuitive web applications. I aim to contribute to a collaborative team, enhance professional skills, and create high-quality, responsive
                        user interfaces."
                    </p>
                    <div className="bg-[var(--bg-tertiary)] p-6 rounded-lg shadow-md animate-fade-in-up delay-200">
                        <h4 className="text-xl font-semibold mb-3 text-[var(--text-accent)]">Education</h4>
                        <p className="font-medium">LNCT University</p>
                        <p>Masters of Computer Application</p>
                        <p>GPA: 8.3</p>
                        <p className="text-sm text-gray-500 mt-2">Bhopal | 2022-2024</p>
                    </div>
                </div>
                <div className="space-y-6">
                    <AboutFeatureCard
                        icon={<Code className="w-8 h-8 text-[var(--text-accent)]" />}
                        title="Web Development"
                        description="Creating responsive websites and web applications with modern frameworks."
                        delay={0.2}
                    />
                    <AboutFeatureCard
                        icon={<Palette className="w-8 h-8 text-[var(--text-accent)]" />}
                        title="UI/UX Design"
                        description="Designing intuitive user interfaces and seamless user experiences."
                        delay={0.3}
                    />
                    {/* <AboutFeatureCard
                        icon={<Briefcase className="w-8 h-8 text-[var(--text-accent)]" />}
                        title="Project Management"
                        description="Leading projects from conception to completion with agile methodologies."
                        delay={0.4}
                    /> */}
                </div>
            </div>
        </section>
    );
};

// About Feature Card Component
const AboutFeatureCard = ({ icon, title, description, delay }) => {
    const cardRef = useRef(null);

    useEffect(() => {
        if (window.gsap && window.ScrollTrigger) {
            window.gsap.fromTo(cardRef.current,
                { opacity: 0, x: 50 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    delay: delay,
                    scrollTrigger: {
                        trigger: cardRef.current,
                        start: 'top 90%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        }
    }, [delay]);

    return (
        <div ref={cardRef} className="bg-[var(--card-bg)] p-6 rounded-xl shadow-md flex items-start space-x-4 hover:shadow-xl transition-all duration-300">
            <div className="flex-shrink-0">
                {icon}
            </div>
            <div>
                <h4 className="text-xl font-semibold mb-1 text-[var(--text-accent)]">{title}</h4>
                <p className="text-[var(--text-primary)]">{description}</p>
            </div>
        </div>
    );
};


// Skills Section Component
const SkillsSection = () => {
    const [activeTab, setActiveTab] = useState('all');

    const skillsData = {
        all: [
            { name: 'JavaScript', percentage: 90, icon: <Code /> },
            { name: 'React', percentage: 95, icon: <Layers /> },
            { name: 'HTML', percentage: 98, icon: <Code /> },
            { name: 'CSS', percentage: 95, icon: <Palette /> },
            { name: 'Tailwind CSS', percentage: 90, icon: <Zap /> },
            { name: 'Core Java', percentage: 80, icon: <Terminal /> },
            { name: 'MySQL', percentage: 75, icon: <Database /> },
            { name: 'Git/GitHub', percentage: 85, icon: <GitBranch /> },
            { name: 'VS Code', percentage: 90, icon: <Monitor /> },
            { name: 'Chrome DevTools', percentage: 85, icon: <Settings /> },
            { name: 'Vercel', percentage: 70, icon: <Cloud /> },
        ],
        frontend: [
            { name: 'JavaScript', percentage: 90, icon: <Code /> },
            { name: 'React', percentage: 95, icon: <Layers /> },
            { name: 'HTML', percentage: 98, icon: <Code /> },
            { name: 'CSS', percentage: 95, icon: <Palette /> },
            { name: 'Tailwind CSS', percentage: 90, icon: <Zap /> },
        ],
        backend: [
            { name: 'Core Java', percentage: 80, icon: <Terminal /> },
            { name: 'MySQL', percentage: 75, icon: <Database /> },
        ],
        tools: [
            { name: 'Git/GitHub', percentage: 85, icon: <GitBranch /> },
            { name: 'VS Code', percentage: 90, icon: <Monitor /> },
            { name: 'Chrome DevTools', percentage: 85, icon: <Settings /> },
            { name: 'Vercel', percentage: 70, icon: <Cloud /> },
        ],
    };

    const currentSkills = skillsData[activeTab];

    return (
        <section id="skills" className="py-16 px-6 md:px-12 bg-[var(--bg-secondary)] rounded-xl mx-4 md:mx-12 mb-12 shadow-lg">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-[var(--text-accent)] animate-fade-in-up">My Skills</h2>
            <div className="flex justify-center mb-8 space-x-4 animate-fade-in-up delay-100">
                {Object.keys(skillsData).map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2 rounded-full font-semibold transition-all duration-300
                            ${activeTab === tab
                                ? 'bg-[var(--primary-color)] text-white shadow-md'
                                : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:bg-[var(--bg-accent)]'
                            } magnetic-button`}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentSkills.map((skill, index) => (
                    <SkillBar
                        key={skill.name}
                        name={skill.name}
                        percentage={skill.percentage}
                        icon={skill.icon}
                        delay={index * 0.1}
                    />
                ))}
            </div>
        </section>
    );
};

// Skill Bar Component
const SkillBar = ({ name, percentage, icon, delay }) => {
    const barRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
      if (window.gsap && window.ScrollTrigger) {
        window.gsap.fromTo(barRef.current,
          { width: '0%' },
          {
            width: `${percentage}%`,
            duration: 1.5,
            ease: 'power2.out',
            delay: delay,
            scrollTrigger: {
              trigger: containerRef.current, 
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, [percentage, delay]);

    return (
      <div ref={containerRef} className="bg-[var(--card-bg)] p-4 rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300">
        <div className="flex items-center mb-2">
          <div className="text-2xl text-[var(--text-accent)] mr-3">
            {icon}
          </div>
          <p className="text-lg font-medium text-[var(--text-primary)]">{name}</p>
          <span className="ml-auto text-sm font-semibold text-[var(--text-accent)]">{percentage}%</span>
        </div>
        <div className="w-full bg-[var(--bg-tertiary)] rounded-full h-2.5">
          <div
            ref={barRef}
            className="bg-[var(--primary-color)] h-2.5 rounded-full"
            style={{ width: '0%' }} 
          ></div>
        </div>
      </div>
    );
};


// Projects Section Component
const ProjectsSection = () => {
  const projects = [
    {
      title: "Pokémon Explorer",
      description: "A responsive React App using Poke API to explore Pokémon details with dynamic routing and API.",
      role: "Built a responsive React app with Poke API integration and reusable components.",
      technologies: ['React.js', 'React Router', 'Axios', 'Poke API', 'JavaScript', 'Tailwind CSS'],
     // date: "May-2025",
      imageUrl: "https://placehold.co/600x400/000000/FFFFFF?text=Pokemon+Explorer",
    },
    {
      title: "E-Commerce Web Application",
      description: "A single page app to browse, add and manage products in a dynamic cart.",
      role: "Built the frontend with React, created a product form with validation, managed state via Context API.",
      technologies: ['React.js', 'JavaScript', 'Context API', 'Local Storage', 'React Router', 'React Toastify', 'nanoid'],
     // date: "March-2025",
      imageUrl: "https://placehold.co/600x400/000000/FFFFFF?text=E-Commerce+App",
    },
    {
      title: "OBYS Agency Website Clone",
      description: "A creative, animated clone of the OBYS agency website showcasing smooth interactive animations and layered motion effects.",
      role: "Designed and implemented engaging UI animations using GSAP and Shery.js, while ensuring seamless responsiveness and consistency across all screen sizes.",
      technologies: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'Shery.js'],
     // date: "June 2024",
      imageUrl: "https://placehold.co/600x400/000000/FFFFFF?text=OBYS+Clone",
    },
    
  ];

  const carouselRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    let retryTimeout;

    const initCarousel = () => {
      // Clear any previous retry timeout
      if (retryTimeout) clearTimeout(retryTimeout);

      // Check if GSAP and its utilities are fully loaded
      if (!window.gsap || !window.gsap.utils || !window.gsap.utils.unitize) {
        console.warn("GSAP or its utilities not loaded, retrying carousel initialization...");
        retryTimeout = setTimeout(initCarousel, 200); // Retry after a short delay
        return;
      }

      const carousel = carouselRef.current;
      if (!carousel) {
        console.warn("Carousel ref not available, retrying carousel initialization...");
        retryTimeout = setTimeout(initCarousel, 200); // Retry if ref is null
        return;
      }

      // Calculate the total width of the *first set* of projects
      const originalProjectCount = projects.length;
      let widthOfOneSet = 0;
      const children = Array.from(carousel.children); // Convert HTMLCollection to Array

      if (children.length === 0) {
        console.warn("No children in carousel, retrying carousel initialization...");
        retryTimeout = setTimeout(initCarousel, 200); // Retry if no children
        return;
      }

      // Sum the width of the first 'originalProjectCount' children
      for (let i = 0; i < originalProjectCount; i++) {
        if (children[i]) {
          widthOfOneSet += children[i].offsetWidth;
          // Add the gap between elements.
          // Get the actual computed value of the gap from the parent.
          if (i < originalProjectCount - 1) { // Apply gap for all but the last item in the set
            const carouselStyle = window.getComputedStyle(carousel);
            const gapValue = parseFloat(carouselStyle.gap);
            if (!isNaN(gapValue)) {
                widthOfOneSet += gapValue;
            } else {
                // Fallback to a default gap if parsing fails (e.g., 2rem = 32px)
                widthOfOneSet += 32;
            }
          }
        }
      }

      console.log("Calculated widthOfOneSet for carousel:", widthOfOneSet);
      if (widthOfOneSet === 0) {
          console.warn("widthOfOneSet is 0 after calculation, retrying carousel initialization.");
          retryTimeout = setTimeout(initCarousel, 200); // Retry if width is 0
          return;
      }

      // Kill any existing animation to prevent duplicates on re-render
      if (animationRef.current) {
        animationRef.current.kill();
      }

      // Set initial position
      window.gsap.set(carousel, { x: 0 });

      // Create the continuous animation
      animationRef.current = window.gsap.to(carousel, {
        x: -widthOfOneSet, // Move left by the total width of one set of projects
        duration: originalProjectCount * 5, // Adjust duration for speed (e.g., 5 seconds per project)
        ease: "none",
        repeat: -1, // Infinite loop
        modifiers: {
          x: window.gsap.utils.unitize(x => parseFloat(x) % widthOfOneSet) // Wrap around for seamless loop
        }
      });

      // Pause on hover
      const pauseOnHover = () => {
        if (animationRef.current) animationRef.current.pause();
      };
      const resumeOnLeave = () => {
        if (animationRef.current) animationRef.current.play();
      };

      carousel.addEventListener('mouseenter', pauseOnHover);
      carousel.addEventListener('mouseleave', resumeOnLeave);

      // Clean up event listeners on component unmount
      return () => {
        if (animationRef.current) animationRef.current.kill();
        if (carousel) {
          carousel.removeEventListener('mouseenter', pauseOnHover);
          carousel.removeEventListener('mouseleave', resumeOnLeave);
        }
        if (retryTimeout) clearTimeout(retryTimeout); // Clear any pending retry
      };
    };

    // Initial call to start the carousel logic
    initCarousel();

    // Cleanup function for the useEffect hook itself (for when component unmounts)
    return () => {
      if (retryTimeout) clearTimeout(retryTimeout); // Ensure timeout is cleared on unmount
    };
  }, [projects]); // Re-run if projects array changes

  return (
    <section id="projects" className="py-16 px-6 md:px-12 bg-[var(--bg-secondary)] rounded-xl mx-4 md:mx-12 mb-12 shadow-lg overflow-hidden">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-[var(--text-accent)] animate-fade-in-up">My Projects</h2>
      <div className="relative">
        <div
          ref={carouselRef}
          className="flex flex-nowrap items-stretch gap-8 pb-4" // Use flex for horizontal layout
          style={{ width: 'max-content' }} // Ensure content takes up max width for scrolling
        >
          {/* Render projects twice for seamless looping */}
          {projects.concat(projects).map((project, index) => (
            <div key={`${project.title}-${index}`} className="flex-shrink-0 w-[calc(100vw-3rem)] sm:w-[calc(50vw-3rem)] lg:w-[calc(33.333vw-3rem)] max-w-sm">
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


// Project Card Component
const ProjectCard = ({ title, description, role, technologies, date, imageUrl }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    // Ensure GSAP and ScrollTrigger are loaded before attempting to use them
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.fromTo(cardRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, []);

  // Make the image magnetic with Shery.js
  const imageRef = useShery(null, 'makeMagnet', {
    // Shery.js makeMagnet options
    ease: "cubic-bezier(0.23, 1, 0.320, 1)",
    duration: 1,
  });

  return (
    <div ref={cardRef} className="bg-[var(--card-bg)] p-6 rounded-xl shadow-lg border border-[var(--border-color)] hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <img
        ref={imageRef} // Apply ref for Shery.js
        src={imageUrl}
        alt={title}
        className="w-full h-48 object-cover rounded-lg mb-4 magnetic-image"
        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/CCCCCC/333333?text=Image+Not+Found'; }}
      />
      <h3 className="text-2xl font-semibold mb-2 text-[var(--text-accent)]">{title}</h3>
      <p className="text-[var(--text-primary)] mb-3 flex-grow">{description}</p>
      <p className="text-sm text-[var(--text-primary)] mb-2">
        <span className="font-semibold">Role:</span> {role}
      </p>
      <div className="flex flex-wrap gap-2 mb-3">
        {technologies.map((tech) => (
          <span key={tech} className="bg-[var(--tech-badge-bg)] text-[var(--tech-badge-text)] text-xs font-medium px-2.5 py-0.5 rounded-full">
            {tech}
          </span>
        ))}
      </div>
      <p className="text-sm text-gray-500 mt-auto">{date}</p>
    </div>
  );
};

// Certification Card Component
const CertificationCard = ({ title, description, technologies, date, icon }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.fromTo(cardRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, []);

  return (
    <div ref={cardRef} className="bg-[var(--card-bg)] p-6 rounded-xl shadow-lg border border-[var(--border-color)] hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="flex items-center mb-4">
        {icon && <div className="flex-shrink-0 mr-3">{icon}</div>}
        <h3 className="text-2xl font-semibold text-[var(--text-accent)]">{title}</h3>
      </div>
      <p className="text-[var(--text-primary)] mb-3 flex-grow">{description}</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {technologies.map((tech) => (
          <span key={tech} className="bg-[var(--tech-badge-bg)] text-[var(--tech-badge-text)] text-xs font-medium px-2.5 py-0.5 rounded-full">
            {tech}
          </span>
        ))}
      </div>
      <p className="text-sm text-gray-500 mt-auto">{date}</p>
    </div>
  );
};

// Contact Section Component
const ContactSection = () => {
    const formRef = useRef(null);

    useEffect(() => {
        if (window.gsap && window.ScrollTrigger) {
            window.gsap.fromTo(formRef.current,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: formRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        }
    }, []);

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     // In a real application, you would send this data to a backend service (e.g., Formspree, Netlify Forms, custom API)
    //    alert('Form Submit');
    //    e.preventDefault();
    //     // You can add your form submission logic here
    // };
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Form submitted!'); 
        e.target.reset();
    };

    return (
        <section id="contact" className="py-16 px-6 md:px-12 bg-[var(--bg-secondary)] rounded-xl mx-4 md:mx-12 mb-12 shadow-lg">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-[var(--text-accent)] animate-fade-in-up">Get In Touch</h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <div className="text-lg text-[var(--text-primary)] space-y-6 animate-fade-in-up delay-100">
                    <p>
                        I'm actively looking for new opportunities and would love to connect! Feel free to reach out.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <Mail className="w-6 h-6 text-[var(--text-accent)]" />
                            <span>radhikad523@gmail.com</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <Phone className="w-6 h-6 text-[var(--text-accent)]" />
                            <span>+91 871800 7085</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <Linkedin className="w-6 h-6 text-[var(--text-accent)]" />
                            <a href="https://www.linkedin.com/in/radhika-dubey-37a03026a/" target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
                        </div>
                        <div className="flex items-center space-x-3">
                            <Github className="w-6 h-6 text-[var(--text-accent)]" />
                            <a href="https://github.com/03-9-rd" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
                        </div>
                    </div>
                </div>
                <div ref={formRef} className="bg-[var(--card-bg)] p-8 rounded-xl shadow-lg animate-fade-in-up delay-200">
                    <h3 className="text-2xl font-semibold mb-6 text-[var(--text-accent)]">Send a Message</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-[var(--text-primary)] text-sm font-medium mb-1">Your Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="w-full p-3 rounded-md bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--text-accent)]"
                                placeholder="Write your name..."
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-[var(--text-primary)] text-sm font-medium mb-1">Your Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="w-full p-3 rounded-md bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--text-accent)]"
                                placeholder="Write your email..."
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-[var(--text-primary)] text-sm font-medium mb-1">Your Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                className="w-full p-3 rounded-md bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--text-accent)]"
                                placeholder="Hello, I'd like to talk about..."
                                required
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="w-full px-6 py-3 bg-[var(--primary-color)] text-white font-semibold rounded-md shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 magnetic-button"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};


// Root component wrapped with ThemeProvider
export default function PortfolioApp() {
  return (
    <ThemeProvider>
      <PortfolioAppContent />
    </ThemeProvider>
  );
}

// Separate component for the main app content to be wrapped by ThemeProvider
const PortfolioAppContent = () => {
  return <App />;
};
