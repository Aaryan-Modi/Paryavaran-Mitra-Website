import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Heart, Users, ArrowRight, X, Quote, Briefcase, 
  Clock, GraduationCap, ChevronLeft, ChevronRight 
} from 'lucide-react';
import './Contribute.css';

const Contribute = () => {
  const navigate = useNavigate();
  
  const [isJoinMenuOpen, setIsJoinMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('full-time');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const gcImages = ["/hero1.png", "/hero2.png", "/hero3.png"];

  // --- DATA MAPPING ---
  const staffData = {
    'full-time': [
      { id: "ananya-iyer", name: "Ananya Iyer", tag: "Staff Experience", quote: "Impact isn't just a goal; it's our daily culture.", shortExp: "Joining as a Senior Researcher 4 years ago, I've seen our projects grow from workshops to state-wide policy changes...", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800" },
      { id: "vikram-mehta", name: "Vikram Mehta", tag: "Staff Experience", quote: "We don't just work; we restore.", shortExp: "Managing the rural reforestation wing has been a rewarding journey. Seeing dry patches turn green is a feeling words can't describe...", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800" }
    ],
    'part-time': [
      { id: "rohit-sharma", name: "Rohit Sharma", tag: "Expert Consultant", quote: "Balance is the key to sustainable living.", shortExp: "As a part-time urban planner, I help the NGO integrate green pockets into smart city designs without leaving my day job...", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800" },
      { id: "priya-das", name: "Priya Das", tag: "Community Liaison", quote: "Every weekend is an opportunity to heal the earth.", shortExp: "I lead community drives every Saturday. It’s amazing how much a group of dedicated part-timers can achieve in just a few hours...", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800" }
    ],
    'intern': [
      { id: "sneha-kapoor", name: "Sneha Kapoor", tag: "Student Intern", quote: "This internship changed my career path.", shortExp: "I came here for a certificate but stayed for the cause. Learning about grassroots conservation has been eye-opening...", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800" },
      { id: "arjun-v", name: "Arjun V", tag: "Tech Intern", quote: "Coding for a cause feels different.", shortExp: "Helping build the digital infrastructure for tree tracking was my project. It’s great to see my code making a real-world impact...", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800" }
    ]
  };

  const currentList = staffData[activeTab];

  // Reset index when switching tabs
  useEffect(() => { setCurrentIdx(0); }, [activeTab]);

  // 1. Ensure you use the navigate hook (you already have it at the top)
const handleDonateClick = (amount) => {
  // We navigate to /donate and pass the amount in the "state" 
  // so the Donate page can read it using useLocation()
  navigate('/donate', { state: { selectedAmount: amount } });
};

  useEffect(() => {
    const timer = setInterval(() => { setCurrentSlide((prev) => (prev + 1) % gcImages.length); }, 4000);
    return () => clearInterval(timer);
  }, [gcImages.length]);

  const handleNext = () => setCurrentIdx((prev) => (prev + 1) % currentList.length);
  const handlePrev = () => setCurrentIdx((prev) => (prev - 1 + currentList.length) % currentList.length);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % gcImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + gcImages.length) % gcImages.length);

  return (
    <div className="contribute-page-wrapper">
      <section className="fullscreen-section hero-bg">
        <div className="hero-content-center">
          <h1 className="main-display-title">Contribute</h1>
          {/* <p className="main-display-subtitle">Be the breath of fresh air the world needs.</p> */}
          <div className="hero-accent-line"></div>
          
          <div className="join-cta-container">
            <h2 className="cta-heading">Every small contribution can create a big impact. By supporting our organization, you become a part of a community that is dedicated to bringing positive change to society. Your contributions help us carry out important initiatives such as environmental conservation, community development, education awareness, and sustainable living.</h2>
            <br />
            <h2 className="cta-heading">With your support, we can expand our programs, reach more communities, and work towards building a cleaner, healthier, and more sustainable future for everyone.</h2>
            <br />
            <h2 className="cta-heading">Whether it is through donations, volunteering, or spreading awareness, every effort matters. Together, we can make a difference and inspire change that lasts for generations.</h2>

            <button onClick={() => setIsJoinMenuOpen(true)} className="join-us-pulse-btn">
              Join Our Team <Users size={22} />
            </button>
          </div>
        </div>

                    {isJoinMenuOpen && (
              <div className="modal-overlay-blur">
                <div className="modal-container-floating">
                  {/* Moved inside the container for perfect alignment */}
                  <button onClick={() => setIsJoinMenuOpen(false)} className="close-modal-outside">
                    <X size={24} strokeWidth={2.5} />
                  </button>

                  <div className="modal-top-recruitment">
                    <div className="recruitment-flex-row">
                      <button onClick={() => setActiveTab('full-time')} className={`recruit-option-btn ft ${activeTab === 'full-time' ? 'active' : ''}`}>
                        <Briefcase size={18} /> Full-Time
                      </button>
                      <button onClick={() => setActiveTab('part-time')} className={`recruit-option-btn pt ${activeTab === 'part-time' ? 'active' : ''}`}>
                        <Clock size={18} /> Part-Time
                      </button>
                      <button onClick={() => setActiveTab('intern')} className={`recruit-option-btn it ${activeTab === 'intern' ? 'active' : ''}`}>
                        <GraduationCap size={18} /> Intern
                      </button>
                    </div>
              </div>
              <div className="modal-lower-grid">
                <div className="editorial-layout">
                  <div className="editorial-text">
                    <span className="experience-tag">{currentList[currentIdx].tag}</span>
                    <h2 className="editorial-title">{currentList[currentIdx].name}</h2>
                    <div className="editorial-quote"><Quote size={20} /><p>{currentList[currentIdx].quote}</p></div>
                    <p className="editorial-lead">{currentList[currentIdx].shortExp}</p>
                    <button 
                    className="view-details-btn" 
                    onClick={() => {
                      // If activeTab is 'intern', we go to /internships (matching your route)
                      // Otherwise, it goes to /full-time or /part-time
                      const path = activeTab === 'intern' ? 'internships' : activeTab;
                      navigate(`/contribute/${path}`);
                      setIsJoinMenuOpen(false); // Close modal on navigation
                    }}
                  >
                    View Role Details <ArrowRight size={18} />
                  </button>
                  </div>

                  <div className="editorial-visual">
                    <div className="card-stack">
                      {currentList.map((staff, index) => {
                        let pos = index === currentIdx ? "active" : (index === (currentIdx + 1) % currentList.length ? "next" : "hidden");
                        return (
                          <div key={staff.id} className={`stack-card ${pos}`}>
                            <img src={staff.image} alt={staff.name} />
                            {/* Added overlay for better contrast against bright images */}
                            <div className="card-image-overlay"></div> 
                            <div className="card-name-label">{staff.name}</div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="stack-nav">
                      <button onClick={handlePrev} className="stack-arrow"><ChevronLeft size={24} /></button>
                      <button onClick={handleNext} className="stack-arrow"><ChevronRight size={24} /></button>
                    </div>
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
              <div className="impact-card"
              onClick={() => handleDonateClick(500)}>
                <h3>₹500</h3>
                <p>Plants 5 native saplings and ensures their care for 2 years.</p>
              </div>
              <div className="impact-card featured"
              onClick={() => handleDonateClick(2000)}>
                <div className="best-value">Most Popular</div>
                <h3>₹2,000</h3>
                <p>Funds a full day of environmental workshops for 50+ students.</p>
              </div>
              <div className="impact-card"
              onClick={() => handleDonateClick(5000)}>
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
    
    {/* LEFT SIDE: The Glass Card */}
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

    {/* RIGHT SIDE: The Editorial Image Stack (Same as Join Team Modal) */}
    <div className="gc-image-side">
      <div className="gc-editorial-visual">
        <div className="card-stack">
          {gcImages.map((img, index) => {
            // Logic: Is it the current slide, the next one peeking, or hidden?
            let pos = index === currentSlide ? "active" : (index === (currentSlide + 1) % gcImages.length ? "next" : "hidden");
            return (
              <div key={index} className={`stack-card ${pos}`}>
                <img src={img} alt={`Green Catalyst ${index}`} />
                <div className="card-image-overlay"></div>
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows positioned like the Modal */}
        <div className="stack-nav">
          <button onClick={prevSlide} className="stack-arrow">
            <ChevronLeft size={24} />
          </button>
          <button onClick={nextSlide} className="stack-arrow">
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