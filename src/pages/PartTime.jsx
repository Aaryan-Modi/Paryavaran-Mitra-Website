import React, { useState } from 'react';
import { Send, Clock, Laptop, CheckCircle, User, Mail, MessageSquare } from 'lucide-react';
import './CareerPages.css';

const ptExperiences = [
  { 
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d", 
    name: "Dr. Rohit Sharma", 
    role: "GIS Consultant", 
    text: "Contributing 15 hours a week allows me to bring my technical expertise to the NGO while continuing my private research." 
  },
  { 
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330", 
    name: "Meera Deshmukh", 
    role: "Policy Consultant", 
    text: "The flexible remote-work culture here is perfect for professionals who want to make an impact without a 9-to-5 desk commitment." 
  }
];

export default function PartTime() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="career-subpage pt-theme">
      {/* SECTION 1: INTRODUCTION */}
      <section className="career-intro pt-bg">
        <div className="intro-glass-card">
          <span className="type-tag">Expertise-Led</span>
          <h1>Flexible Contribution</h1>
          <p>
            Balance your professional expertise with your personal schedule. Our part-time 
            opportunities are designed for consultants, specialists, and advisors 
            who want to drive change on their own terms.
          </p>
          <div className="intro-features">
            <span><Clock size={18} /> Flexible Hours</span>
            <span><Laptop size={18} /> Hybrid/Remote</span>
            <span><CheckCircle size={18} /> Expert Roles</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: EXPERIENCE */}
      <section className="career-experience">
        <div className="exp-inner">
          <div className="exp-text-side">
            <h2>Specialized Impact</h2>
            <p>Meet the experts who bridge the gap between high-level strategy and grassroots implementation through flexible collaboration.</p>
          </div>
          
          <div className="editorial-stack">
            {ptExperiences.map((exp, idx) => (
              <div key={idx} className={`exp-card ${idx === currentSlide ? "active" : "hidden"}`}>
                <img src={exp.img} alt={exp.name} />
                <div className="exp-quote">
                  <p>"{exp.text}"</p>
                  <h4>— {exp.name}</h4>
                </div>
              </div>
            ))}
            <button className="stack-next pt-btn" onClick={() => setCurrentSlide((currentSlide + 1) % ptExperiences.length)}>
              Next Story
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: RECRUITMENT */}
      <section className="career-recruitment">
        <div className="form-container">
          <h2>Apply for Part-Time</h2>
          <form className="recruitment-form">
            <div className="form-grid">
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
            </div>
            <select className="form-select" required>
              <option value="">Available Hours per Week</option>
              <option value="10-15">10-15 Hours</option>
              <option value="15-25">15-25 Hours</option>
              <option value="custom">Project-based only</option>
            </select>
            <input type="text" placeholder="Area of Expertise (e.g. Legal, GIS, PR)" required />
            <textarea rows="4" placeholder="Tell us about your current professional commitments..."></textarea>
            <button type="submit" className="submit-btn pt-btn">Send Inquiry <Send size={18} /></button>
          </form>
        </div>
      </section>
    </div>
  );
}