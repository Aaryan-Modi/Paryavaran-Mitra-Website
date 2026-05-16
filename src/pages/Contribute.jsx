import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Users,
  ArrowRight,
  X,
  Quote,
  Briefcase,
  Clock,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  PenLine,
  Share2,
  Handshake,
} from "lucide-react";
import PageHero from "../components/PageHero/PageHero";
import "./Contribute.css";

const Contribute = () => {
  const navigate = useNavigate();

  const [isJoinMenuOpen, setIsJoinMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("full-time");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const gcImages = ["/hero1.png", "/hero2.png", "/hero3.png"];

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

  const staffData = {
    "full-time": [
      {
        id: "ananya-iyer",
        name: "Ananya Iyer",
        tag: "Staff Experience",
        quote: "Impact isn't just a goal; it's our daily culture.",
        shortExp:
          "Joining as a Senior Researcher 4 years ago, I've seen our projects grow from workshops to state-wide policy changes...",
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800",
      },
      {
        id: "vikram-mehta",
        name: "Vikram Mehta",
        tag: "Staff Experience",
        quote: "We don't just work; we restore.",
        shortExp:
          "Managing the rural reforestation wing has been a rewarding journey. Seeing dry patches turn green is a feeling words can't describe...",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800",
      },
    ],
    "part-time": [
      {
        id: "rohit-sharma",
        name: "Rohit Sharma",
        tag: "Expert Consultant",
        quote: "Balance is the key to sustainable living.",
        shortExp:
          "As a part-time urban planner, I help the NGO integrate green pockets into smart city designs without leaving my day job...",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800",
      },
      {
        id: "priya-das",
        name: "Priya Das",
        tag: "Community Liaison",
        quote: "Every weekend is an opportunity to heal the earth.",
        shortExp:
          "I lead community drives every Saturday. It’s amazing how much a group of dedicated part-timers can achieve in just a few hours...",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800",
      },
    ],
    intern: [
      {
        id: "sneha-kapoor",
        name: "Sneha Kapoor",
        tag: "Student Intern",
        quote: "This internship changed my career path.",
        shortExp:
          "I came here for a certificate but stayed for the cause. Learning about grassroots conservation has been eye-opening...",
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800",
      },
      {
        id: "arjun-v",
        name: "Arjun V",
        tag: "Tech Intern",
        quote: "Coding for a cause feels different.",
        shortExp:
          "Helping build the digital infrastructure for tree tracking was my project. It’s great to see my code making a real-world impact...",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800",
      },
    ],
  };

  const currentList = staffData[activeTab];

  useEffect(() => {
    setCurrentIdx(0);
  }, [activeTab]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % gcImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [gcImages.length]);

  const handleNext = () =>
    setCurrentIdx((prev) => (prev + 1) % currentList.length);
  const handlePrev = () =>
    setCurrentIdx(
      (prev) => (prev - 1 + currentList.length) % currentList.length,
    );
  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % gcImages.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + gcImages.length) % gcImages.length);

  return (
    <div className="contribute-page">
      <PageHero
        eyebrow="Get Involved"
        title="Contribute to Environmental Change"
        subtitle="Your time and energy are the catalysts for sustained ecological balance."
        bgImage="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1920"
      >
        <button
          onClick={() => setIsJoinMenuOpen(true)}
          className="contribute-hero__btn"
        >
          Explore Open Roles <Users size={20} />
        </button>
      </PageHero>

      {/* JOIN MODAL */}
      {isJoinMenuOpen && (
          <div className="modal-overlay">
            <div className="modal-container">
              <button
                onClick={() => setIsJoinMenuOpen(false)}
                className="modal-close"
              >
                <X size={24} />
              </button>
              <div className="modal-tabs">
                <button
                  onClick={() => setActiveTab("full-time")}
                  className={activeTab === "full-time" ? "active" : ""}
                >
                  <Briefcase size={18} /> Full-Time
                </button>
                <button
                  onClick={() => setActiveTab("part-time")}
                  className={activeTab === "part-time" ? "active" : ""}
                >
                  <Clock size={18} /> Part-Time
                </button>
                <button
                  onClick={() => setActiveTab("intern")}
                  className={activeTab === "intern" ? "active" : ""}
                >
                  <GraduationCap size={18} /> Intern
                </button>
              </div>
              <div className="modal-content">
                <div className="modal-text">
                  <span className="modal-tag">
                    {currentList[currentIdx].tag}
                  </span>
                  <h2>{currentList[currentIdx].name}</h2>
                  <div className="modal-quote">
                    <Quote size={20} />
                    <p>{currentList[currentIdx].quote}</p>
                  </div>
                  <p className="modal-desc">
                    {currentList[currentIdx].shortExp}
                  </p>
                </div>
                <div className="modal-visual">
                  <div className="modal-card">
                    <img
                      src={currentList[currentIdx].image}
                      alt={currentList[currentIdx].name}
                    />
                  </div>
                  <div className="modal-nav">
                    <button onClick={handlePrev}>
                      <ChevronLeft size={24} />
                    </button>
                    <button onClick={handleNext}>
                      <ChevronRight size={24} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
      )}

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
            {supportWays.map(({ title, text, Icon }) => (
              <article className="contribute-support__card" key={title}>
                <span>
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: SINGLE DONATE BLOCK */}
      <section className="contribute-donate">
        <div className="contribute-donate__inner">
          <div className="contribute-donate__content">
            <h2 className="contribute-donate__title">
              Why Your Support Matters
            </h2>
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

      {/* SECTION 3: GREEN CATALYST */}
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
                <button onClick={prevSlide}>
                  <ChevronLeft size={24} />
                </button>
                <button onClick={nextSlide}>
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contribute;
