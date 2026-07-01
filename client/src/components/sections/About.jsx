import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import portrait from "../../assets/Vishnu_profile.png";
import { Link, useLocation } from "react-router-dom";
import { FiLinkedin, FiGithub, FiTwitter, FiInstagram, FiMail, FiGlobe, FiBookOpen } from "react-icons/fi";
import { PROFILE_DATA, SOCIALS_DATA } from "../../data/portfolioData";

export function About({ hideImage = false, isHome = true }) {
    const location = useLocation();

    const [socials, setSocials] = useState([]);
    const [images, setImages] = useState({});
    const [profile, setProfile] = useState({
        fullName: "Vishnu Varadhan",
        jobTitle: "Product Designer & AI Engineer",
        bio: "Hi, I'm Vishnu Varadhan — a product designer and AI engineer passionate about crafting meaningful and impactful digital experiences.",
        yearsOfExperience: "03",
        completedProjects: "30+",
        clientsWorldwide: "33",
        phone: "+91 9390234567",
        email: "[EMAIL_ADDRESS]",
        location: "Bengaluru, karnataka, India"
    });

    const stats = [
        { label: "Years of Experience", value: profile.yearsOfExperience || "12" },
        { label: "Completed Projects", value: profile.completedProjects || "270" },
        { label: "Clients Worldwide", value: profile.clientsWorldwide || "50+" },
    ];

    useEffect(() => {
        if (SOCIALS_DATA && SOCIALS_DATA.length > 0) {
            setSocials(SOCIALS_DATA);
        } else {
            setSocials([
                { platform: "LinkedIn", url: "https://www.linkedin.com/in/vishnu-varadhan", icon: "Linkedin" },
                { platform: "GitHub", url: "https://github.com/vishnu-varadhan", icon: "Github" },
                { platform: "Email", url: "mailto:hello@vishnuvaradhan.com", icon: "Mail" }
            ]);
        }

        if (PROFILE_DATA) {
            setProfile(PROFILE_DATA);
        }
    }, []);

    const getIconComponent = (iconName) => {
        switch (iconName?.toLowerCase()) {
            case "linkedin": return <FiLinkedin size={22} />;
            case "github": return <FiGithub size={22} />;
            case "twitter": return <FiTwitter size={22} />;
            case "instagram": return <FiInstagram size={22} />;
            case "mail": return <FiMail size={22} />;
            case "behance": return <FiBookOpen size={22} />;
            default: return <FiGlobe size={22} />;
        }
    };

    return (
        <section id="About" style={{ 
            padding: isHome ? "140px 0" : "0", 
            minHeight: hideImage ? "100vh" : "auto",
            display: "flex",
            alignItems: "center",
            background: "var(--bg)", 
            position: "relative", 
            overflow: "hidden" 
        }}>
            <div className="container" style={{ width: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: isHome ? 100 : 80, flexWrap: "wrap" }}>

                    {/* Left Column */}
                    <div style={{ flex: isHome ? "1.3" : (hideImage ? "1" : "1.2"), minWidth: 320 }}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 style={{
                                fontFamily: "var(--font-heading)",
                                fontSize: isHome ? "clamp(5rem, 10vw, 120px)" : "clamp(5rem, 12vw, 100px)",
                                fontWeight: 800,
                                textTransform: "uppercase",
                                lineHeight: 0.85,
                                color: "#fff",
                                marginBottom: 40,
                                letterSpacing: "-0.02em"
                            }}>
                                About Me
                            </h1>

                            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                                <h2 style={{
                                    fontFamily: "var(--font-heading)",
                                    fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                                    fontWeight: 700,
                                    textTransform: "uppercase",
                                    color: "#fff",
                                    letterSpacing: "0.02em",
                                    margin: 0
                                }}>
                                    {profile.fullName}
                                </h2>
                                <span style={{
                                    display: "block",
                                    width: 14,
                                    height: 14,
                                    borderRadius: "50%",
                                    background: "#C4FF6B"
                                }} />
                            </div>

                            <div style={{ maxWidth: "560px", marginBottom: 60 }}>
                                <p style={{
                                    fontSize: "clamp(1.1rem, 1.4vw, 1.3rem)",
                                    lineHeight: 1.6,
                                    color: "rgba(255,255,255,0.85)",
                                    marginBottom: 20,
                                    fontWeight: 400
                                }}>
                                    {(profile.aboutMe || profile.bio)?.split(". ")[0]}.
                                </p>
                                {(profile.aboutMe || profile.bio)?.split(". ").length > 1 && (
                                    <p style={{
                                        fontSize: "clamp(1.1rem, 1.4vw, 1.3rem)",
                                        lineHeight: 1.6,
                                        color: "rgba(255,255,255,0.85)",
                                        fontWeight: 400
                                    }}>
                                        {(profile.aboutMe || profile.bio)?.split(". ").slice(1).join(". ")}
                                    </p>
                                )}
                            </div>

                            {/* Socials Row */}
                            <div style={{ display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap", marginTop: "auto" }}>
                                {socials.map((social, i) => (
                                    <motion.a
                                        key={social._id || i}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.15, color: "var(--accent)" }}
                                        style={{ color: "#fff", transition: "0.2s" }}
                                    >
                                        {getIconComponent(social.icon)}
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Image */}
                    {!hideImage && (
                        <motion.div
                            initial={{ opacity: 0, x: 50, scale: 0.9 }}
                            whileInView={{ opacity: 1, x: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: isHome ? 0 : 0.2 }}
                            style={{ flex: "1", minWidth: 320, display: "flex", justifyContent: isHome ? "center" : "flex-end" }}
                        >
                            <div style={{
                                width: "100%",
                                maxWidth: isHome ? 440 : 480,
                                borderRadius: 48,
                                overflow: "hidden",
                                border: "1px solid rgba(255,255,255,0.1)",
                                boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
                                position: "relative",
                                transform: "none",
                                aspectRatio: "4/5"
                            }}>
                                <img src={images.about || images.hero || portrait} alt="Srikanth" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                                {isHome && <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.3), transparent)" }} />}
                            </div>
                        </motion.div>
                    )}

                </div>
            </div>

            {/* Background Texture Overlay */}
            <div style={{ position: "absolute", inset: 0, opacity: 0.03, pointerEvents: "none", background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />
        </section>
    );
}
