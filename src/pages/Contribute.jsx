import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// Ensure ChevronLeft and ChevronRight are imported here!
import { Heart, Users, ArrowRight, X, Quote, Briefcase, Clock, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';
import './Contribute.css';

const Contribute = () => {
  const [isJoinMenuOpen, setIsJoinMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    { name: "Aarav Sharma", role: "Ex-Intern", quote: "A life-changing experience.", image: "/work-community.jpg" },
    { name: "Sanya Gupta", role: "Full-time Member", quote: "Impactful and rewarding.", image: "/work-research.jpg" },
    { name: "Rahul Verma", role: "Intern", quote: "Learned so much about nature.", image: "/work-education.jpg" }
  ];

  const gcImages = ["/hero1.png", "/hero2.png", "/hero3.png"];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % gcImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % gcImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + gcImages.length) % gcImages.length);

  return (
    <div className="contribute-page-wrapper">
      
      {/* SECTION 1: HERO & JOIN NGO */}
      <section className="fullscreen-section hero-bg">
        <div className="hero-content-center">
          <h1 className="main-display-title">Contribute</h1>
          <p className="main-display-subtitle">Be the breath of fresh air the world needs.</p>
          <div className="hero-accent-line"></div>
          
          <div className="join-cta-container">
            <h2 className="cta-heading">Ready to lead the change?</h2>
            <p className="cta-text">Whether you have hours or years to give, there's a place for you here.</p>
            <button onClick={() => setIsJoinMenuOpen(true)} className="join-us-pulse-btn">
              Join Our Team <Users size={22} />
            </button>
          </div>
        </div>

        {/* MODAL POPUP */}
        {isJoinMenuOpen && (
          <div className="modal-overlay-blur">
            <div className="modal-container-floating">
              <button onClick={() => setIsJoinMenuOpen(false)} className="close-modal-x">
                <X size={28} />
              </button>

              <div className="modal-top-recruitment">
                <p className="recruitment-label">Choose Your Engagement</p>
                <div className="recruitment-flex-row">
                  <button className="recruit-option-btn"><Briefcase size={18} /> Full-Time</button>
                  <button className="recruit-option-btn"><Clock size={18} /> Part-Time</button>
                  <button className="recruit-option-btn"><GraduationCap size={18} /> Intern</button>
                </div>
              </div>

              <div className="modal-lower-grid">
                <div className="modal-text-content">
                  <span className="brand-small-tag">Paryavaran Mitra</span>
                  <h3 className="modal-impact-quote">"We don't just plant trees; we grow future leaders."</h3>
                  <div className="quote-snippet">
                    <Quote className="text-emerald-500" size={32} />
                    <p>Gain hands-on experience in sustainable research, education, and advocacy.</p>
                  </div>
                </div>

                <div className="modal-scroller-area">
                  <div className="scroller-track animate-loop">
                    {[...testimonials, ...testimonials].map((t, i) => (
                      <div key={i} className="scroller-card">
                        <img src={t.image} alt={t.name} />
                        <div className="scroller-card-details">
                          <h4>{t.name}</h4>
                          <span className="role-tag">{t.role}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 2: DONATE */}
      <section className="fullscreen-section donate-bg">
        <div className="donate-fullscreen-content">
          <h2 className="giant-bg-text">DONATE</h2>
          
          <div className="donate-main-grid">
            {/* Left: Branding & Message */}
            <div className="donate-text-side">
              <span className="donate-badge">Direct Impact</span>
              <h2 className="donate-title">Fuel the movement for a greener tomorrow.</h2>
              <p className="donate-description">
                Your contribution directly funds tree plantation drives, school eco-clubs, 
                and rural sustainability projects. Every rupee helps us restore the Earth.
              </p>
              
              <div className="donate-security-note">
                <Heart size={16} className="text-orange-500" />
                <span>Secure & Transparent 80G Tax Exempted Donations</span>
              </div>

              <Link to="/donate" className="hero-donate-button">
                Donate Now <ArrowRight size={24} />
              </Link>
            </div>

            {/* Right: Impact Cards (Visualizing the help) */}
            <div className="donate-impact-grid">
              <div className="impact-card">
                <h3>₹500</h3>
                <p>Plants 5 native saplings and ensures their care for 2 years.</p>
              </div>
              <div className="impact-card featured">
                <div className="best-value">Most Popular</div>
                <h3>₹2,000</h3>
                <p>Funds a full day of environmental workshops for 50+ students.</p>
              </div>
              <div className="impact-card">
                <h3>₹5,000</h3>
                <p>Supports a community-led rainwater harvesting project.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* SECTION 3: GREEN CATALYST */}
      <section className="fullscreen-section gc-bg">
        <div className="gc-flex-container">
          
          {/* LEFT SIDE: Your Glass Card */}
          <div className="gc-card-glass">
            <div className="gc-text-content">
              <span className="brand-tag">YOUTH EMPOWERMENT</span>
              <h2 className="gc-large-title">Green Catalyst</h2>
              <div className="gc-orange-divider"></div>
              
              <p className="gc-main-description">
                Our flagship youth-led movement. We transform students into environmental 
                leaders through creative action, eco-clubs, and real-world impact.
              </p>

              <div className="gc-stats-row">
                <div className="gc-stat-item">
                  <span className="stat-value">50+</span>
                  <span className="stat-name">INSTITUTIONS</span>
                </div>
                <div className="gc-stat-item">
                  <span className="stat-value">5,000+</span>
                  <span className="stat-name">CATALYSTS</span>
                </div>
              </div>

              <button className="gc-discover-btn">
                Discover More <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* RIGHT SIDE: The Images (Carousel/Stack) */}
          <div className="gc-image-side">
            <div className="gc-image-carousel">
              {gcImages.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`carousel-card ${idx === currentSlide ? 'active' : 'hidden'}`}
                >
                  <img src={img} alt="Green Catalyst Activity" />
                </div>
              ))}
              
              {/* Manual Navigation Arrows */}
              <div className="carousel-nav">
                <button onClick={prevSlide} className="nav-arrow"><ChevronLeft size={24} /></button>
                <button onClick={nextSlide} className="nav-arrow"><ChevronRight size={24} /></button>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contribute;