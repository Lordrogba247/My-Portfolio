import { useEffect, useRef } from "react";
import "./Hero.css";
import Image from "../../assets/Adedapo.png";

const TOOLS = ["HTML", "CSS", "JavaScript", "React", "AI Tools", "Adobe Photoshop", "Adobe Illustrator", "CorelDraw", "Canva", "GitHub", "Vercel", "Render"];

const STATS = [
    { label: "ROLE", value: "Frontend Developer & Graphic Designer" },
    { label: "BASED IN", value: "Nigeria, Osun & Kwara" },
    { label: "FOCUS", value: "Client Sites & Own Projects" },
    { label: "WORKING STYLE", value: "Remote, Flexible, Reliable" },
];

export default function Hero() {
    const rootRef = useRef(null);

    // Layered parallax: pointer position drives CSS variables that the
    // hero layers consume at different depths. Fine pointers only.
    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (!window.matchMedia("(pointer: fine)").matches) return;

        let raf = null;
        const onMouse = (e) => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = null;
                const x = e.clientX / window.innerWidth - 0.5;
                const y = e.clientY / window.innerHeight - 0.5;
                root.style.setProperty("--px", x.toFixed(3));
                root.style.setProperty("--py", y.toFixed(3));
            });
        };
        window.addEventListener("mousemove", onMouse, { passive: true });
        return () => {
            window.removeEventListener("mousemove", onMouse);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div className="hero-root" ref={rootRef}>
            <div className="hero-body">

                <div className="hero-left-wrap">
                    <div className="hero-left-glow" />
                    <div className="hero-left">
                        <div className="about-badge">
                            <span className="badge-dot" />
                            OPEN TO FREELANCE PROJECTS
                        </div>

                        <h1 className="hero-name">
                            <span className="hero-name-line"><span>Aderogba</span></span>
                            <span className="hero-name-line"><span>Michael Adedapo</span></span>
                        </h1>

                        <p className="hero-tagline">
                            Bringing ideas to life through{" "}
                            <span className="tagline-accent">code and design.</span>
                        </p>

                        <p className="hero-desc">
                            I build websites that help businesses get more clients. Your website should be your best salesperson. Most websites look good but don't bring in clients, I fix that.
                        </p>
                        <p className="hero-desc">
                            I hand-code every site from scratch using HTML, CSS, JavaScript and React. AI-powered workflows, delivered fast, without cutting corners.
                        </p>

                        <div className="hero-actions">
                            <button className="btn-primary" onClick={() => scrollTo("contact")}>
                                Start a Project →
                            </button>
                            <button className="btn-ghost" onClick={() => scrollTo("projects")}>
                                View My Work →
                            </button>
                        </div>
                    </div>
                </div>

                {/* Profile Card */}
                <div className="profile-card">
                    <div className="card-glow-sweep" />

                    <div className="card-header">
                        <div className="card-avatar-wrap">
                            <div className="card-avatar">
                                <img src={Image} alt="Aderogba Michael Adedapo" />
                            </div>
                        </div>
                        <div>
                            <p className="card-role-label">FRONTEND DEVELOPER & GRAPHIC DESIGNER</p>
                            <p className="card-name">Aderogba Michael Adedapo</p>
                        </div>
                    </div>

                    <div className="card-divider" />

                    <div className="card-stats">
                        {STATS.map(({ label, value }) => (
                            <div className="card-stat" key={label}>
                                <p className="stat-label">{label}</p>
                                <p className="stat-value">{value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="card-tools">
                        <p className="stat-label">TOOLS I USE</p>
                        <div className="tools-list">
                            {TOOLS.map((tool) => (
                                <span className="tool-tag" key={tool}>{tool}</span>
                            ))}
                        </div>
                    </div>

                    <div className="card-footer">
                        <div className="card-status">
                            <span className="status-dot" />
                            <span>Currently accepting freelance projects</span>
                        </div>
                        <div className="selected-note">• Selected projects only.</div>
                    </div>
                </div>

            </div>
        </div>
    );
}
