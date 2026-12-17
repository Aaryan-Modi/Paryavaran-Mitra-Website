import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  ArrowRight,
  X,
  GraduationCap,
  Briefcase,
  Clock,
  ChevronLeft,
  ChevronRight,
  PenLine,
  Share2,
  Handshake,
} from "lucide-react";
import PageHero from "../components/PageHero/PageHero";
import { useAllOpenings } from "../lib/useOpenings";
import SEO from "../components/SEO/SEO";
import "./Contribute.css";

const typeConfig = {
  internship: {
    label: "Internship",
    icon: GraduationCap,
    path: "/contribute/internships",
    color: "var(--green-mid)",
  },
  "full-time": {
    label: "Full-Time",
    icon: Briefcase,
    path: "/contribute/full-time",
    color: "var(--green-deep)",
  },
  "part-time": {
    label: "Part-Time",
    icon: Clock,
    path: "/contribute/part-time",
    color: "var(--accent-olive)",
  },
};

const supportWays = [
  {
    title: "Volunteer with Paryavaran Mitra",
    text: "Work with the team on environmental education, public programmes, documentation, and community outreach.",
    Icon: Handshake,
  },
  {
    title: "Share your skill or research",
    text: "Contribute legal, technical, communication, teaching, documentation, or research expertise to strengthen environmental advocacy.",
    Icon: Users,
  },
  {
    title: "Be a communicator",
    text: "Help friends, family, institutions, and local groups understand environmental issues and participate in public-interest action.",
    Icon: Share2,
  },
  {
    title: "Write for the magazine",
    text: "Send articles on environment, pollution, law, policy, climate, and local ecological concerns for Paryavaran Mitra magazine.",
    Icon: PenLine,
  },
];

const gcImages = ["/greencatalyst1.png", "/greencatalyst2.png", "/greencatalyst3.png"];

const Contribute = () => {
  const [isJoinMenuOpen, setIsJoinMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { openings, loading } = useAllOpenings();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % gcImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % gcImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + gcImages.length) % gcImages.length);

  const grouped = openings.reduce((acc, o) => {
    if (!acc[o.type]) acc[o.type] = [];
    acc[o.type].push(o);
    return acc;
  }, {});

  return (
    <main className="contribute-page">
      <SEO
        title="Contribute"
        description="Volunteer, intern, or partner with Paryavaran Mitra. Explore open roles and ways to support environmental work in Gujarat."
        path="/contribute"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "Contribute", url: "/contribute" }]}
      />
      <PageHero
        eyebrow="Get Involved"
        title="Contribute to Environmental Change"
        subtitle="Your time and energy are the catalysts for sustained ecological balance."
        bgImage="/gallery/05-gallery.jpg"
      >
        <button
          onClick={() => setIsJoinMenuOpen(true)}
          className="contribute-hero__btn"
        >
          Explore Open Roles <Users size={20} />
        </button>
      </PageHero>

      {/* OPEN ROLES MODAL */}
      {isJoinMenuOpen && (
        <div className="modal-overlay" onClick={() => setIsJoinMenuOpen(false)}>
          <div className="modal-container modal-container--roles" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setIsJoinMenuOpen(false)} className="modal-close" aria-label="Close">
              <X size={24} />
            </button>

            <div className="modal-roles-header">
              <h2>Open Roles</h2>
              <p>Positions currently accepting applications at Paryavaran Mitra</p>
            </div>

            {loading ? (
              <p className="modal-roles-empty">Loading...</p>
            ) : openings.length === 0 ? (
              <div className="modal-roles-empty-state">
                <p className="modal-roles-empty">No roles are currently open.</p>
                <p className="modal-roles-empty-sub">
                  Check back soon, or reach out at{" "}
                  <a href="mailto:paryavaranmitra@yahoo.com">paryavaranmitra@yahoo.com</a>
                </p>
              </div>
            ) : (
              <div className="modal-roles-sections">
                {Object.entries(grouped).map(([type, roles]) => {
                  const cfg = typeConfig[type] || { label: type, icon: Briefcase, path: "/contribute" };
                  const Icon = cfg.icon;
                  return (
                    <div className="modal-roles-section" key={type}>
                      <div className="modal-roles-section-header">
                        <Icon size={18} />
                        <span>{cfg.label}</span>
                      </div>
                      <div className="modal-roles-list">
                        {roles.map((role) => (
                          <Link
                            key={role.id}
                            to={cfg.path}
                            className="modal-role-card"
                            onClick={() => setIsJoinMenuOpen(false)}
                          >
                            <div className="modal-role-card__title">{role.title}</div>
                            {role.department && (
                              <div className="modal-role-card__dept">{role.department}</div>
                            )}
                            {role.deadline && (
                              <div className="modal-role-card__deadline">
                                Deadline: {new Date(role.deadline).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                              </div>
                            )}
                          </Link>
                        ))}
                      </div>
                      <Link to={cfg.path} className="modal-roles-link" onClick={() => setIsJoinMenuOpen(false)}>
                        View {cfg.label} page <ArrowRight size={14} />
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* HOW YOU CAN SUPPORT */}
      <section className="contribute-support">
        <div className="contribute-support__inner">
          <div className="contribute-support__header">
            <span className="contribute-gc__tag">SUPPORT US</span>
            <h2>How You Can Support Us</h2>
            <p>
              Paryavaran Mitra welcomes people who want to work for the
              environment, contribute skills, share research, or support public
              environmental communication.
            </p>
          </div>
          <div className="contribute-support__grid">
            {supportWays.map(({ title, text }) => (
              <article className="contribute-support__card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DONATE BLOCK */}
      <section className="contribute-donate">
        <div className="contribute-donate__inner">
          <div className="contribute-donate__content">
            <h2 className="contribute-donate__title">Why Your Support Matters</h2>
            <p className="contribute-donate__desc">
              Donations help fund environmental hearings, community awareness
              programs, legal support initiatives, and youth environmental
              movements. Become a pillar of local ecological empowerment.
            </p>
            <Link to="/donate" className="contribute-donate__btn">
              Proceed to Donate <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* GREEN CATALYST */}
      <section className="contribute-gc">
        <div className="contribute-gc__inner">
          <div className="contribute-gc__text">
            <span className="contribute-gc__tag">YOUTH EMPOWERMENT</span>
            <h2 className="contribute-gc__title">Green Catalyst</h2>
            <div className="contribute-gc__divider"></div>
            <p className="contribute-gc__desc">
              Our flagship youth-led environmental movement. We transform
              students into environmental leaders through creative action,
              eco-clubs, and real-world impact.
            </p>
            <a
              className="contribute-gc__link"
              href="https://greencatalyst.org.in"
              target="_blank"
              rel="noreferrer"
            >
              Visit greencatalyst.org.in →
            </a>
            <div className="contribute-gc__stats">
              <div>
                <strong>50+</strong>
                <span>Institutions</span>
              </div>
              <div>
                <strong>5,000+</strong>
                <span>Student Catalysts</span>
              </div>
            </div>
          </div>

          <div className="contribute-gc__visual">
            <div className="gc-carousel">
              {gcImages.map((img, idx) => (
                <div
                  key={idx}
                  className={`gc-slide ${idx === currentSlide ? "active" : ""}`}
                  style={{
                    transform: `translateX(${(idx - currentSlide) * 100}%)`,
                    opacity: Math.abs(idx - currentSlide) <= 1 ? 1 : 0,
                  }}
                >
                  <img src={img} alt={`Green Catalyst slide ${idx + 1}`} />
                </div>
              ))}
              <div className="gc-nav">
                <button onClick={prevSlide} aria-label="Previous slide"><ChevronLeft size={24} /></button>
                <button onClick={nextSlide} aria-label="Next slide"><ChevronRight size={24} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contribute;
