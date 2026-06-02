import React, { useEffect, useRef, useState } from "react";
import "./index.css";

const profileImage = "/mithun.png";

const skills = [
  "React",
  "Vite",
  "JavaScript",
  "Responsive Design",
  "UI / UX Design",
  "Cinematic Motion",
  "GitHub",
  "Vercel",
];

const projects = [
  {
    title: "Pascha Restaurant Website",
    tag: "Restaurant Website",
    desc: "A premium restaurant website with cinematic food sections, smooth layout, and modern business presentation.",
    link: "https://pascha-web-samurai-websites.vercel.app/",
    image: "/projects/pascha.png",
  },
  {
    title: "BrainLit Homework AI",
    tag: "AI Study App",
    desc: "A smart homework helper app built with modern UI, AI-focused learning flow, and student-friendly design.",
    link: "https://homework-ai-app.vercel.app/",
    image: "/projects/brainlit.png",
  },
  {
    title: "Samurai Websites",
    tag: "Agency Website",
    desc: "The official Samurai Websites brand site with futuristic design, cinematic motion, and premium agency style.",
    link: "https://samurai-websites-alke.vercel.app/",
    image: "/projects/samurai.png",
  },
  {
    title: "Hangover Gaming Cult",
    tag: "Gaming Cafe Website",
    desc: "A dark premium gaming cafe website with red-black energy, powerful sections, and cinematic UI.",
    link: "https://hangover-gaming-cult-samurai-websit.vercel.app/",
    image: "/projects/hangover.png",
  },
];

const services = [
  "Business Websites",
  "Landing Pages",
  "Portfolio Websites",
  "Website Maintenance",
];

export default function App() {
  const [introPlaying, setIntroPlaying] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const cursorDotRef = useRef(null);
  const cursorGlowRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = introDone ? "auto" : "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [introDone]);

  useEffect(() => {
    const isMobile = window.innerWidth < 800;

    const moveCursor = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }

      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }

      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty("--mx", `${x}px`);
        spotlightRef.current.style.setProperty("--my", `${y}px`);
      }
    };

    const revealOnScroll = () => {
      document.querySelectorAll(".reveal").forEach((el) => {
        const rect = el.getBoundingClientRect();

        if (rect.top < window.innerHeight * 0.84) {
          el.classList.add("show");
        }
      });
    };

    const tiltCards = document.querySelectorAll(".tilt");

    const handleTilt = (e, card) => {
      if (isMobile) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateY = (x / rect.width - 0.5) * 8;
      const rotateX = (y / rect.height - 0.5) * -8;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    };

    const resetTilt = (card) => {
      card.style.transform = "";
    };

    tiltCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => handleTilt(e, card));
      card.addEventListener("mouseleave", () => resetTilt(card));
    });

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("scroll", revealOnScroll);

    revealOnScroll();

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("scroll", revealOnScroll);

      tiltCards.forEach((card) => {
        card.onmousemove = null;
        card.onmouseleave = null;
      });
    };
  }, [introDone]);

  const playCinematicSfx = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      const master = ctx.createGain();
      master.gain.value = 0.68;
      master.connect(ctx.destination);

      const hit = ctx.createOscillator();
      const hitGain = ctx.createGain();
      hit.type = "sine";
      hit.frequency.setValueAtTime(82, now);
      hit.frequency.exponentialRampToValueAtTime(28, now + 1.2);
      hitGain.gain.setValueAtTime(0.0001, now);
      hitGain.gain.exponentialRampToValueAtTime(0.9, now + 0.03);
      hitGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      hit.connect(hitGain);
      hitGain.connect(master);
      hit.start(now);
      hit.stop(now + 1.25);

      const slash = ctx.createOscillator();
      const slashGain = ctx.createGain();
      slash.type = "sawtooth";
      slash.frequency.setValueAtTime(1200, now + 0.38);
      slash.frequency.exponentialRampToValueAtTime(120, now + 0.82);
      slashGain.gain.setValueAtTime(0.0001, now + 0.35);
      slashGain.gain.exponentialRampToValueAtTime(0.38, now + 0.42);
      slashGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.86);
      slash.connect(slashGain);
      slashGain.connect(master);
      slash.start(now + 0.35);
      slash.stop(now + 0.9);

      const shimmer = ctx.createOscillator();
      const shimmerGain = ctx.createGain();
      shimmer.type = "triangle";
      shimmer.frequency.setValueAtTime(350, now + 0.9);
      shimmer.frequency.exponentialRampToValueAtTime(1300, now + 1.8);
      shimmerGain.gain.setValueAtTime(0.0001, now + 0.88);
      shimmerGain.gain.exponentialRampToValueAtTime(0.18, now + 1.08);
      shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.95);
      shimmer.connect(shimmerGain);
      shimmerGain.connect(master);
      shimmer.start(now + 0.88);
      shimmer.stop(now + 2);
    } catch (err) {
      console.log("Audio blocked or unavailable:", err);
    }
  };

  const startIntro = () => {
    if (introPlaying) return;

    setIntroPlaying(true);
    playCinematicSfx();

    setTimeout(() => {
      setIntroDone(true);
    }, 2500);
  };

  return (
    <>
      {!introDone && (
        <div className={`intro-overlay ${introPlaying ? "playing" : ""}`}>
          <div className="intro-grid"></div>
          <div className="intro-vignette"></div>
          <div className="intro-ring r1"></div>
          <div className="intro-ring r2"></div>
          <div className="intro-ring r3"></div>
          <div className="intro-slash"></div>

          <div className="intro-content">
            <div className="intro-topline">Samurai Websites</div>
            <h1 className="intro-logo">
              Samurai<span>.</span>
            </h1>
            <div className="intro-line"></div>
            <div className="intro-sub">Premium Digital Experiences</div>
            <button className="intro-btn" onClick={startIntro}>
              Enter Experience
            </button>
          </div>
        </div>
      )}

      <main className="site">
        <div ref={cursorDotRef} className="cursor-dot"></div>
        <div ref={cursorGlowRef} className="cursor-glow"></div>
        <div ref={spotlightRef} className="spotlight"></div>

        <div className="grid-bg"></div>
        <div className="grain"></div>
        <div className="scan-beam"></div>
        <div className="floating-kanji">侍</div>
        <div className="blur-orb one"></div>
        <div className="blur-orb two"></div>
        <div className="rail r1"></div>
        <div className="rail r2"></div>
        <div className="rail r3"></div>

        <nav className="nav">
          <div className="container nav-inner">
            <a href="#home" className="logo">
              Samurai
            </a>

            <div className="nav-links">
              <a href="#home">Home</a>
              <a href="#style">Style</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#services">Services</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </nav>

        <div className="container">
          <section className="hero" id="home">
            <div className="hero-copy-wrap">
              <div className="eyebrow">
                <span></span>
                Founder Portfolio
              </div>

              <h1 className="hero-title">
                <span className="muted">Mithun</span>
                <span className="accent">Krrishnan D</span>
              </h1>

              <div className="role">Founder & CEO of Samurai Websites</div>

              <p className="copy">
                I build premium websites with cinematic visuals, smooth motion,
                sharp structure, and high-end presentation for businesses that
                want to look powerful online.
              </p>

              <div className="satisfying-lines">
                <div className="s-line">
                  <span className="bar"></span>
                  Luxury digital experiences with cinematic impact
                </div>
                <div className="s-line">
                  <span className="bar"></span>
                  Premium UI systems crafted with Samurai precision
                </div>
                <div className="s-line">
                  <span className="bar"></span>
                  Clean design, strong branding, smooth interactions
                </div>
              </div>

              <div className="hero-actions">
                <a href="#projects">
                  <button className="btn primary">See My Work</button>
                </a>
                <a href="#contact">
                  <button className="btn">Contact Me</button>
                </a>
              </div>

              <div className="hero-metrics">
                <div className="metric">
                  <strong>4+</strong>
                  <span>Major Projects</span>
                </div>
                <div className="metric">
                  <strong>100%</strong>
                  <span>Mobile Focus</span>
                </div>
                <div className="metric">
                  <strong>∞</strong>
                  <span>Samurai Energy</span>
                </div>
              </div>
            </div>

            <div className="hero-stage">
              <div className="halo-outer"></div>
              <div className="halo-inner"></div>

              <div className="main-portrait-frame">
                <div className="portrait-panel">
                  <img
                    src={profileImage}
                    alt="Mithun Krrishnan D"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageLoaded(false)}
                  />

                  {!imageLoaded && (
                    <div className="portrait-fallback">
                      <div>
                        <strong>MK</strong>
                        Add your image as <br />
                        public/mithun.png
                      </div>
                    </div>
                  )}

                  <div className="portrait-info">
                    <strong>Mithun Krrishnan D</strong>
                    <p>
                      Young founder building premium websites with futuristic
                      style, cinematic motion, and Samurai discipline.
                    </p>
                  </div>
                </div>
              </div>

              <div className="katana"></div>
            </div>
          </section>
        </div>

        <section className="stats-strip">
          <div className="container stats-grid">
            <div className="stat-box">
              <strong>10+</strong>
              <span>Design Concepts</span>
            </div>
            <div className="stat-box">
              <strong>4+</strong>
              <span>Major Projects</span>
            </div>
            <div className="stat-box">
              <strong>100%</strong>
              <span>Responsive Focus</span>
            </div>
            <div className="stat-box">
              <strong>24/7</strong>
              <span>Creative Grind</span>
            </div>
          </div>
        </section>

        <div className="container">
          <section className="section reveal" id="style">
            <div className="section-head">
              <div className="section-badge">
                <span className="dot-small"></span>
                Website Style
              </div>

              <h2 className="section-title">
                Clean <span>Cinematic</span> Screens
              </h2>

              <p className="section-copy">
                Premium websites should feel clean, fast, balanced, and sharp.
                This red-black Samurai style gives brands a powerful online
                presence without feeling messy.
              </p>
            </div>

            <div className="showcase-shell">
              <div className="browser">
                <div className="browser-top">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>

                <div className="browser-body">
                  <div className="browser-copy">
                    <small>Samurai Websites</small>
                    <h3>
                      Premium <span>Digital</span> Impact
                    </h3>
                    <p>
                      A cinematic web experience crafted for brands that want to
                      look modern, powerful, and unforgettable online.
                    </p>
                  </div>

                  <div className="browser-art"></div>
                </div>
              </div>
            </div>
          </section>

          <section className="section reveal" id="skills">
            <div className="section-head">
              <div className="section-badge">
                <span className="dot-small"></span>
                Skills
              </div>

              <h2 className="section-title">
                My <span>Tools</span>
              </h2>
            </div>

            <div className="cards-grid">
              {skills.map((skill) => (
                <div key={skill} className="glass-card skill-card tilt">
                  {skill}
                </div>
              ))}
            </div>
          </section>

          <section className="section reveal" id="projects">
            <div className="section-head">
              <div className="section-badge">
                <span className="dot-small"></span>
                Projects
              </div>

              <h2 className="section-title">
                Selected <span>Work</span>
              </h2>
            </div>

            <div className="cards-grid">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="glass-card project-card tilt"
                >
                  <div className="project-thumb">
                    <img
                      src={project.image}
                      alt={project.title}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  <h3>{project.title}</h3>
                  <div className="project-tag">{project.tag}</div>
                  <p>{project.desc}</p>

                  <a href={project.link} target="_blank" rel="noreferrer">
                    <button className="project-btn">View Live</button>
                  </a>
                </div>
              ))}
            </div>
          </section>

          <section className="section reveal" id="services">
            <div className="section-head">
              <div className="section-badge">
                <span className="dot-small"></span>
                Services
              </div>

              <h2 className="section-title">
                What I <span>Build</span>
              </h2>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <div key={service} className="glass-card service-card tilt">
                  {service}
                </div>
              ))}
            </div>
          </section>

          <section className="section reveal" id="contact">
            <div className="section-head">
              <div className="section-badge">
                <span className="dot-small"></span>
                Contact
              </div>

              <h2 className="section-title">
                Let’s Build Something <span>Sharp</span>
              </h2>

              <p className="section-copy">
                No booking forms. No boring process. Just send me a message and
                let’s talk about building a premium website for your brand.
              </p>
            </div>

            <div className="final-cta glass-card tilt">
              <div>
                <h3>Ready to make your business look premium online?</h3>
                <p>
                  I create modern, cinematic, mobile-friendly websites with
                  clean design, smooth motion, and Samurai-level attention to
                  detail.
                </p>
              </div>

              <div className="final-actions">
                <a href="mailto:narutomithun28@gmail.com">
                  <button className="btn primary">Email Me</button>
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <button className="btn">Instagram</button>
                </a>
              </div>
            </div>
          </section>
        </div>

        <footer className="footer">
          © 2026 Mithun Krrishnan D — Founder & CEO of Samurai Websites
        </footer>
      </main>
    </>
  );
}