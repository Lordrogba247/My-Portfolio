import { useEffect, useState } from "react";
import "./Navbar.css";

const NAV_LINKS = [
    { label: "About", target: "hero" },
    { label: "Built/Designed", target: "projects" },
    { label: "What I Do", target: "do" },
    { label: "Process", target: "work" },
    { label: "Testimonials", target: "testimonials" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    // Lock background scroll while the mobile menu is open
    useEffect(() => {
        if (!menuOpen) return;
        const html = document.documentElement;
        const { body } = document;
        const prevHtmlOverflow = html.style.overflow;
        const prevBodyOverflow = body.style.overflow;
        html.style.overflow = "hidden";
        body.style.overflow = "hidden";
        return () => {
            html.style.overflow = prevHtmlOverflow;
            body.style.overflow = prevBodyOverflow;
        };
    }, [menuOpen]);

    const scrollTo = (id) => {
        setMenuOpen(false); // close menu (and release scroll lock) first
        const el = document.getElementById(id);
        if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth" }));
    };

    return (
        <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""} ${menuOpen ? "navbar--menu-open" : ""}`}>
            <button type="button" className="navbar-logo" onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} aria-label="Back to top">
                <span className="logo-bracket">&lt;</span>
                <span className="logo-name"> CodeWithRogba </span>
                <span className="logo-bracket">/&gt;</span>
            </button>

            {/* Desktop links */}
            <ul className="navbar-links">
                {NAV_LINKS.map((l) => (
                    <li key={l.label}>
                        <button className="nav-link-btn" onClick={() => scrollTo(l.target)}>
                            {l.label}
                        </button>
                    </li>
                ))}
            </ul>

            {/* Desktop CTA */}
            <button className="btn-cta" onClick={() => scrollTo("contact")}>
                Start a Project →
            </button>

            {/* Hamburger button (mobile only) */}
            <button
                className={`hamburger ${menuOpen ? "open" : ""}`}
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
            >
                <span />
                <span />
                <span />
            </button>

            {/* Mobile dropdown menu */}
            <div id="mobile-menu" className={`mobile-menu ${menuOpen ? "open" : ""}`}>
                <ul>
                    {NAV_LINKS.map((l) => (
                        <li key={l.label}>
                            <button className="nav-link-btn" onClick={() => scrollTo(l.target)}>
                                {l.label}
                            </button>
                        </li>
                    ))}
                </ul>
                <button className="btn-cta" onClick={() => scrollTo("contact")}>
                    Start a Project →
                </button>
            </div>
        </nav>
    );
}