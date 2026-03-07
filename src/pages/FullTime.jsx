import React, { useState } from 'react';
import { Send, CheckCircle, User, Mail, FileText, Briefcase } from 'lucide-react';
import './CareerPages.css';

const fullTimeExp = [
  { img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2", name: "Ananya Iyer", role: "Sr. Researcher", text: "Leading the policy wing here for 3 years has been the most fulfilling chapter of my career." },
  { img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e", name: "Vikram Mehta", role: "Project Manager", text: "The balance between field execution and strategic planning is what makes full-time roles here unique." }
];

export default function FullTime() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="career-subpage ft-theme">
      {/* SECTION 1: INTRODUCTION */}
      <section className="career-intro ft-bg">
        <div className="intro-glass-card">
          <span className="type-tag">Career Path</span>
          <h1>Full-Time Impact</h1>
          <p>Join our core mission. We are looking for dedicated professionals ready to commit to long-term environmental restoration and community leadership.</p>
          <div className="intro-features">
            <span><CheckCircle size={18} /> Health Benefits</span>
            <span><CheckCircle size={18} /> Annual Research Grants</span>
            <span><CheckCircle size={18} /> Paid Impact Leave</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: EXPERIENCE */}
      <section className="career-experience">
        <div className="exp-inner">
          <div className="exp-text-side">
            <h2>Professional Journeys</h2>
            <p>See how our full-time members have grown from project leads to environmental pioneers.</p>
          </div>
          <div className="editorial-stack">
            {fullTimeExp.map((exp, idx) => (
              <div key={idx} className={`exp-card ${idx === currentSlide ? "active" : "hidden"}`}>
                <img src={exp.img} alt={exp.name} />
                <div className="exp-quote">
                  <p>"{exp.text}"</p>
                  <h4>{exp.name} — {exp.role}</h4>
                </div>
              </div>
            ))}
            <button className="stack-next" onClick={() => setCurrentSlide((currentSlide + 1) % fullTimeExp.length)}>Next Story</button>
          </div>
        </div>
      </section>

      {/* SECTION 3: RECRUITMENT */}
      <section className="career-recruitment">
        <div className="form-container">
          <h2>Apply for Full-Time</h2>
          <form className="recruitment-form">
            <div className="form-grid">
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
            </div>
            <input type="text" placeholder="Years of Professional Experience" required />
            <input type="url" placeholder="LinkedIn Profile URL" required />
            <textarea rows="4" placeholder="Describe your long-term vision for this role..."></textarea>
            <button type="submit" className="submit-btn ft-btn">Submit Application <Send size={18} /></button>
          </form>
        </div>
      </section>
    </div>
  );
}