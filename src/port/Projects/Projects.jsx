import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import "./Projects.css";
import posDesign from "../../assets/design-project-1.jpg";
import shake from "../../assets/design-project-2.png";
import penWorld from "../../assets/design-project-4.jpg";
import priceList from "../../assets/design-project-5.jpg";
import december from "../../assets/design-project-3.png";
import mkCouture from "../../assets/design-project-7.jpg";
import willow from "../../assets/design-project-8.jpg";
import prettyCrown from "../../assets/design-project-11.png";
import sisiPelebe from "../../assets/design-project-13.jpg";
import glorylandCbt from "../../assets/gloryland-cbt-interface.svg";
// Simplified to three top-level filters
const FILTERS = ["All", "Website", "Design"];

const PROJECTS = [
    {
        title: "Adeyemi & Hart LLP: Law Firm Website",
        desc: "A premium law firm website built with React and plain CSS, pairing elegant serif typography with rich animations and real photography in a fully responsive, polished finish.",
        url: "https://law-firm-demo-five.vercel.app",
        tags: ["React", "CSS", "Vite"],
        category: "Website",
        type: "dev",
        liveUrl: "https://law-firm-demo-five.vercel.app",
    },
    {
        title: "Heroes College & Primary School",
        desc: "A fully responsive school landing site built for a Nigerian institution with campuses in Kwara State — covering admissions, about, and policy pages with smooth React Router navigation and a polished, professional finish.",
        url: "https://www.heroescollegeandprimary.com.ng/",
        tags: ["React", "React Router", "CSS"],
        category: "Website",
        type: "dev",
        liveUrl: "https://www.heroescollegeandprimary.com.ng/",
    },
    {
        title: "Gloryland CBT: Offline Exam Platform",
        desc: "An offline computer-based testing platform for school exams, with admin and student flows, scheduled tests, timed questions, per-student question shuffling, flagging for review and saved progress. It runs offline in the school, so there is no public live demo.",
        url: "https://github.com/Lordrogba247/gloryland-cbt",
        tags: ["React", "JavaScript", "CBT"],
        category: "Website",
        type: "dev",
        offline: true,
        image: glorylandCbt,
        liveUrl: "https://github.com/Lordrogba247/gloryland-cbt",
    },
    {
        title: "Akinsub",
        desc: "The previous website for Akinsub Nigeria Limited, an engineering company serving industrial and commercial projects, with services, projects, downloads and contact pages in a clean, responsive React build.",
        url: "https://akinsub.vercel.app",
        tags: ["React", "JavaScript", "CSS"],
        category: "Website",
        type: "dev",
        liveUrl: "https://akinsub.vercel.app",
    },
    {
        title: "XNO: Restaurant, Lounge & Events Website",
        desc: "A clean, fully responsive website for a restaurant, lounge and events venue, designed to showcase the menu, the space and upcoming events with a premium, inviting finish.",
        url: "https://xnotoronto.ca",
        tags: ["React", "JavaScript", "CSS"],
        category: "Website",
        type: "dev",
        liveUrl: "https://xnotoronto.ca",
    },
    {
        title: "Whot Suya",
        desc: "A food ordering platform with a smooth checkout flow, dynamic order confirmation, and responsive navigation, built with careful attention to real-world payment and delivery edge cases.",
        url: "https://whotfoods.ca",
        tags: ["React", "JavaScript", "CSS"],
        category: "Website",
        type: "dev",
        liveUrl: "https://whotfoods.ca",
    },
    {
        title: "PenWorld ID Card",
        desc: "A web platform that connects clients with ID card designers, allowing users to explore available design services, learn about the designers' offerings, and make enquiries for custom ID card designs.",
        url: "https://pw-idcard.vercel.app/",
        tags: ["React", "JavaScript", "CSS"],
        category: "Website",
        type: "dev",
        liveUrl: "https://pw-idcard.vercel.app/",
    },
    {
        title: "Whot Restaurant",
        desc: "A modern React-powered Canadian restaurant web application with a sleek UI, responsive layout, and seamless component-driven architecture built for performance.",
        url: "https://whot.ca",
        tags: ["React", "JavaScript", "CSS"],
        category: "Website",
        type: "dev",
        liveUrl: "https://whot.ca",
    },
    {
        title: "Fenwick & Oak",
        desc: "A modern website designed for a bespoke woodworking and joinery business, showcasing custom craftsmanship, premium woodwork, and tailored furniture solutions.",
        url: "https://fenwick-two.vercel.app/",
        tags: ["HTML", "CSS", "JavaScript"],
        category: "Website",
        type: "dev",
        liveUrl: "https://fenwick-two.vercel.app/",
    },
    {
        title: "WHOT Foods – Restaurant Website & Ordering Platform (Demo)",
        desc: "A modern, responsive restaurant website featuring e-commerce functionality, allowing customers to explore the menu, browse food items, and place orders online.",
        url: "https://whot-foods.vercel.app/",
        tags: ["HTML", "CSS", "JavaScript"],
        category: "Website",
        type: "dev",
        liveUrl: "https://whot-foods.vercel.app/",
    },
    {
        title: "RogbaDox – AI-Powered Document Platform",
        desc: "A modern web application featuring AI-powered document tools, customizable templates, and file conversion functionality, designed to simplify document creation and management.",
        url: "https://rogbadocforge.onrender.com/",
        tags: ["HTML", "CSS", "JavaScript"],
        category: "Website",
        type: "dev",
        liveUrl: "https://rogbadocforge.onrender.com/",
    },
    {
        title: "MobolajiDesign – Personal Portfolio Website",
        desc: "A modern personal portfolio website designed to showcase professional skills, projects, experience, and achievements, with clear ways for potential clients and employers to get in touch.",
        url: "https://mobolajiportfolio-mu.vercel.app/",
        tags: ["HTML", "CSS", "JavaScript"],
        category: "Website",
        type: "dev",
        liveUrl: "https://mobolajiportfolio-mu.vercel.app/",
    },

    // ── DESIGN WORK ──────────────────────────────────────────────
    // Replace `image` with the path to your actual design shots.
    // Drop your images in e.g. src/assets/designs/ and import them,
    // or reference a public/ path directly as done below.
    {
        title: "Adeoti Ajikanje Enterprises — POS Flyer",
        desc: "A bold, high-contrast promotional flyer designed for a POS/agent banking business — combining a strong red-and-white brand palette, clear service listing, and bank/network logos to build instant trust and communicate value at a glance.",
        image: posDesign,   // ← imported variable, not a string path
        tags: ["Flyer Design", "Branding"],
        category: "Design",
        type: "design",
    },
    {
        title: "Anettcom Technologies Academy — Tech Learning Poster",
        desc: "A striking promotional poster for a tech training academy, built around a human-meets-AI handshake visual to symbolize the shift from learner to tech professional — paired with bold typography and a clean, high-contrast blue palette for strong brand presence.",
        image: shake,
        tags: ["Poster Design", "Branding"],
        category: "Design",
        type: "design",
    },
    {
        title: "PENWorld Web Services",
        desc: "Promotional artwork for PENWorld Web Services, advertising clean, mobile-friendly websites and school portals with bold typography and a clear call to action for businesses and schools.",
        image: penWorld,
        tags: ["Flyer Design", "Web Promo"],
        category: "Design",
        type: "design",
    },
    {
        title: "Ademide Food Mart — Price List Flyer",
        desc: "A tiered price-list flyer for a food mart, organizing three package options with clear iconography and product photography — using a warm yellow-and-brown palette and structured layout to make pricing easy to scan and compare at a glance.",
        image: priceList,
        tags: ["Flyer Design", "Price List"],
        category: "Design",
        type: "design",
    },
    {
        title: "Merry Christmas — Seasonal Greeting Post",
        desc: "A festive seasonal greeting design under my own brand (rogba.graphix), pairing elegant script typography with a warm, cohesive red Christmas theme — designed for social media to combine brand visibility with a personal, festive touch.",
        image: december,
        tags: ["Social Media", "Branding"],
        category: "Design",
        type: "design",
    },
    {
        title: "MK Couture — Fashion Brand Flyer",
        desc: "A layered fashion brand flyer for a custom tailoring business, combining a warm tan-and-charcoal color split, product photo grid, and a services checklist to showcase both traditional wear (agbada, kaftan) and streetwear (hoodies, joggers) under one cohesive brand identity.",
        image: mkCouture,
        tags: ["Flyer Design", "Fashion Branding"],
        category: "Design",
        type: "design",
    },
    {
        title: "The Willows Nest Hotel — Happy New Month Promo",
        desc: "A luxury hotel promotional post pairing a striking 3D architectural render with warm gold-and-brown tones, using bold seasonal messaging to build brand presence while showcasing the property itself as the centerpiece.",
        image: willow,
        tags: ["Social Media", "Hospitality Branding"],
        category: "Design",
        type: "design",
    },
    {
        title: "Pretty Crown Bubbles — Liquid Soap Product Sticker",
        desc: "A vibrant green product flyer for a multipurpose liquid soap, using circular lifestyle photography and a clean benefits checklist to communicate versatility and trust at a glance.",
        image: prettyCrown,
        tags: ["Product Design", "Branding"],
        category: "Design",
        type: "design",
    },
    {
        title: "Sisi Pelebe's Kitchen — Menu & Services Flyer",
        desc: "A warm, appetizing menu flyer for a home kitchen business, pairing a friendly chef portrait with a structured services list and mouth-watering food photography to build trust and drive orders.",
        image: sisiPelebe,
        tags: ["Flyer Design", "Food & Menu Design"],
        category: "Design",
        type: "design",
    },
    // Add more Website or Design entries below anytime — the "All" view
    // automatically shows the first 3 of each, so newest/best work first.
];

function ProjectCard({ project, index, onImageClick }) {
    const [loaded, setLoaded] = useState(false);
    const [errored, setErrored] = useState(false);
    const cardRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        if (cardRef.current) observer.observe(cardRef.current);
        return () => observer.disconnect();
    }, []);

    const isDesign = project.type === "design";

    // Gentle tilt toward the pointer on fine-pointer devices.
    const onTilt = (e) => {
        const el = cardRef.current;
        if (!el || !window.matchMedia("(pointer: fine)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-6px)`;
    };
    const onTiltEnd = () => {
        if (cardRef.current) cardRef.current.style.transform = "";
    };

    return (
        <div
            className={`proj-card ${visible ? "proj-card--visible" : ""}`}
            style={{ animationDelay: `${index * 0.13}s` }}
            ref={cardRef}
            onMouseMove={onTilt}
            onMouseLeave={onTiltEnd}
        >
            {/* Type badge — shows at a glance whether this is Dev or Design work */}
            <div className={`proj-type-badge ${isDesign ? "proj-type-badge--design" : "proj-type-badge--dev"}`}>
                {isDesign ? "🎨 Design" : "💻 Dev"}
            </div>

            {isDesign ? (
                /* ── Design preview: static image, no browser chrome ── */
                <div className="proj-preview proj-preview--design">
                    <div className="proj-frame-wrap proj-frame-wrap--design">
                        {!errored ? (
                            <>
                                {!loaded && (
                                    <div className="proj-skeleton">
                                        <div className="skeleton-shimmer" />
                                    </div>
                                )}
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className={`proj-design-img proj-design-img--clickable ${loaded ? "proj-design-img--loaded" : ""}`}
                                    onLoad={() => setLoaded(true)}
                                    onError={() => setErrored(true)}
                                    onClick={() => onImageClick(project.image, project.title)}
                                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onImageClick(project.image, project.title); } }}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={`View ${project.title} full size`}
                                    loading="lazy"
                                />
                            </>
                        ) : (
                            <div className="proj-fallback">
                                <span className="proj-fallback-icon">🎨</span>
                                <p>{project.title}</p>
                                <span>Image unavailable</span>
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                /* ── Dev preview: fake browser window + live iframe ── */
                <div className="proj-preview">
                    <div className="proj-browser-bar">
                        <div className="browser-dots">
                            <span className="browser-dot red" />
                            <span className="browser-dot yellow" />
                            <span className="browser-dot green" />
                        </div>
                        <span className="browser-url">{project.offline ? "Offline platform" : project.url.replace("https://", "")}</span>
                    </div>
                    <div className="proj-frame-wrap">
                        {project.offline ? (
                            <>
                                <img
                                    src={project.image}
                                    alt={`${project.title} interface`}
                                    className="proj-offline-img proj-design-img--clickable"
                                    onClick={() => onImageClick(project.image, project.title)}
                                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onImageClick(project.image, project.title); } }}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={`View ${project.title} interface full size`}
                                    loading="lazy"
                                />
                                <span className="proj-offline-badge proj-offline-badge--overlay">Offline CBT</span>
                            </>
                        ) : !errored ? (
                            <>
                                {!loaded && (
                                    <div className="proj-skeleton">
                                        <div className="skeleton-shimmer" />
                                    </div>
                                )}
                                <iframe
                                    src={project.url}
                                    title={project.title}
                                    className={`proj-iframe ${loaded ? "proj-iframe--loaded" : ""}`}
                                    onLoad={() => setLoaded(true)}
                                    onError={() => setErrored(true)}
                                    loading="lazy"
                                    sandbox="allow-scripts allow-same-origin"
                                    referrerPolicy="no-referrer"
                                />
                            </>
                        ) : (
                            <div className="proj-fallback">
                                <span className="proj-fallback-icon">🌐</span>
                                <p>{project.title}</p>
                                <span>Preview unavailable</span>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Text info */}
            <div className="proj-info">
                <h3 className="proj-title">{project.title}</h3>
                <p className="proj-desc">{project.desc}</p>
                <div className="proj-tags">
                    {project.tags.map((t) => (
                        <span className="proj-tag" key={t}>{t}</span>
                    ))}
                </div>
                {!isDesign && (
                    <a
                        className="proj-live-btn"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {project.offline ? "View on GitHub >" : "Live Site >"}
                    </a>
                )}
            </div>
        </div>
    );
}

function Lightbox({ image, title, onClose }) {
    const closeRef = useRef(null);

    // Lock background scroll while open, handle Escape / Tab, and
    // restore scroll + focus when closed or unmounted.
    useEffect(() => {
        const { documentElement: html, body } = document;
        const previouslyFocused = document.activeElement;
        const prev = {
            htmlOverflow: html.style.overflow,
            bodyOverflow: body.style.overflow,
            bodyPaddingRight: body.style.paddingRight,
        };
        // Compensate for the disappearing scrollbar so the page behind
        // does not shift sideways on desktop.
        const scrollbarWidth = window.innerWidth - html.clientWidth;
        if (scrollbarWidth > 0) {
            const current = parseFloat(window.getComputedStyle(body).paddingRight) || 0;
            body.style.paddingRight = `${current + scrollbarWidth}px`;
        }
        html.style.overflow = "hidden";
        body.style.overflow = "hidden";

        closeRef.current?.focus();

        const handleKey = (e) => {
            if (e.key === "Escape") {
                onClose();
            } else if (e.key === "Tab") {
                // The close button is the only focusable element in the
                // dialog, so keep focus on it.
                e.preventDefault();
                closeRef.current?.focus();
            }
        };
        window.addEventListener("keydown", handleKey);
        return () => {
            window.removeEventListener("keydown", handleKey);
            html.style.overflow = prev.htmlOverflow;
            body.style.overflow = prev.bodyOverflow;
            body.style.paddingRight = prev.bodyPaddingRight;
            if (previouslyFocused instanceof HTMLElement && document.contains(previouslyFocused)) {
                previouslyFocused.focus();
            }
        };
    }, [onClose]);

    // Rendered through a portal on <body>: the projects section uses a
    // transform for its scroll reveal, and a transformed ancestor turns
    // position:fixed into section-relative positioning — which left the
    // image centred far off-screen behind a blurred backdrop.
    return createPortal(
        <div
            className="lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <button
                type="button"
                ref={closeRef}
                className="lightbox-close"
                onClick={onClose}
                aria-label={`Close ${title}`}
            >
                ✕
            </button>
            <img
                src={image}
                alt={title}
                className="lightbox-img"
                draggable={false}
            />
        </div>,
        document.body
    );
}

export default function Projects() {
    const [active, setActive] = useState("All");
    const sectionRef = useRef(null);
    const [sectionVisible, setSectionVisible] = useState(false);
    const [lightbox, setLightbox] = useState(null); // { image, title } | null
    const closeLightbox = useCallback(() => setLightbox(null), []);

    // Section-level fade-in from below
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setSectionVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.08 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    // "All" shows a curated mix: first 3 Website + first 3 Design projects.
    // Selecting "Website" or "Design" shows everything in that category.
    const filtered =
        active === "All"
            ? [
                ...PROJECTS.filter((p) => p.category === "Website").slice(0, 3),
                ...PROJECTS.filter((p) => p.category === "Design").slice(0, 3),
            ]
            : PROJECTS.filter((p) => p.category === active);

    return (
        <section
            className={`projects-section ${sectionVisible ? "projects-section--visible" : ""}`}
            ref={sectionRef}
        >
            <div className="projects-header">
                <div className="projects-badge">
                    <span className="badge-dot" />
                    MY WORK
                </div>
                <h2 className="projects-heading">Dev &amp; Design Projects.</h2>

                <div className="projects-filters">
                    {FILTERS.map((f) => (
                        <button
                            key={f}
                            className={`filter-btn ${active === f ? "filter-btn--active" : ""}`}
                            aria-pressed={active === f}
                            onClick={() => setActive(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="projects-grid">
                {filtered.map((project, i) => (
                    <ProjectCard
                        key={project.title}
                        project={project}
                        index={i}
                        onImageClick={(image, title) => setLightbox({ image, title })}
                    />
                ))}
            </div>

            {/* ── Lightbox: click a design image to view it full size ── */}
            {lightbox && (
                <Lightbox
                    image={lightbox.image}
                    title={lightbox.title}
                    onClose={closeLightbox}
                />
            )}
        </section>
    );
}