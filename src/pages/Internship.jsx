import React, { useState } from 'react';
import { Send, Zap, GraduationCap, Award, User, Mail, School } from 'lucide-react';
import './CareerPages.css';

const internExperiences = [
  { 
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80", 
    name: "Sneha Kapoor", 
    role: "Green Catalyst Intern", 
    text: "This wasn't just an internship; it was a bootcamp for my leadership skills. I led a tree plantation drive for 500 students!" 
  },
  { 
    img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6", 
    name: "Aaryan Verma", 
    role: "Eco-Club Intern", 
    text: "Working with municipal schools showed me the real power of environmental education at the grassroots level." 
  }
];

export default function Internship() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="career-subpage in-theme">
      {/* SECTION 1: INTRODUCTION */}
      <section className="career-intro in-bg">
        <div className="intro-glass-card">
          <span className="type-tag">The Green Catalyst</span>
          <h1>Nurturing Future Leaders</h1>
          <p>
            Kickstart your environmental journey. Our internships provide hands-on field experience, 
            direct mentorship from experts, and a platform to launch your own eco-initiatives.
          </p>
          <div className="intro-features">
            <span><GraduationCap size={18} /> Mentorship</span>
            <span><Award size={18} /> Certification</span>
            <span><Zap size={18} /> Field Work</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: EXPERIENCE */}
      <section className="career-experience">
        <div className="exp-inner">
          <div className="exp-text-side">
            <h2>Student Stories</h2>
            <p>Our interns don't just observe—they lead. See how students from across the country are becoming catalysts for change.</p>
          </div>
          
          <div className="editorial-stack">
            {internExperiences.map((exp, idx) => (
              <div key={idx} className={`exp-card ${idx === currentSlide ? "active" : "hidden"}`}>
                <img src={exp.img} alt={exp.name} />
                <div className="exp-quote">
                  <p>"{exp.text}"</p>
                  <h4>— {exp.name}</h4>
                </div>
              </div>
            ))}
            <button className="stack-next in-btn" onClick={() => setCurrentSlide((currentSlide + 1) % internExperiences.length)}>
              Next Story
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: RECRUITMENT */}
      <section className="career-recruitment">
        <div className="form-container">
          <h2>Apply for Internship</h2>
          <form className="recruitment-form">
            <div className="form-grid">
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
            </div>
            <div className="form-grid">
              <input type="text" placeholder="College / University" required />
              <input type="text" placeholder="Major / Stream" required />
            </div>
            <input type="text" placeholder="Preferred Duration (e.g. 2 Months, 6 Months)" required />
            <textarea rows="4" placeholder="What specific environmental issue are you most passionate about?"></textarea>
            <button type="submit" className="submit-btn in-btn">Join as Catalyst <Send size={18} /></button>
          </form>
        </div>
      </section>
    </div>
  );
}