import React, { useState } from 'react';
import { Send, CheckCircle, Briefcase, MapPin, Link2, FileText } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import './CareerPages.css';

const fullTimeExp = [
  {
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
    name: "Ananya Iyer",
    role: "Sr. Researcher",
    text: "Leading the policy wing here for 3 years has been the most fulfilling chapter of my career. The work is real, the stakes are real."
  },
  {
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
    name: "Vikram Mehta",
    role: "Project Manager",
    text: "The balance between field execution and strategic planning is what makes full-time roles here unlike anything I've done before."
  }
];

export default function FullTime() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="career-subpage ft-theme">
      <PageHero
        eyebrow="Career Path"
        title="Full-Time Impact"
        subtitle="Join our core mission. Dedicated professionals who commit to long-term environmental restoration and community leadership."
        bgImage="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1920"
      >
        <div className="career-hero-features">
          <span><CheckCircle size={15} /> Health Benefits</span>
          <span><CheckCircle size={15} /> Annual Research Grants</span>
          <span><CheckCircle size={15} /> Paid Impact Leave</span>
        </div>
      </PageHero>

      <section className="career-experience">
        <div className="exp-inner">
          <div className="exp-text-side">
            <h2>Professional Journeys</h2>
            <p>Our full-time members have grown from project leads to environmental pioneers — shaping policy, law, and practice across Gujarat.</p>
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
            <button className="stack-next ft-btn" onClick={() => setCurrentSlide((currentSlide + 1) % fullTimeExp.length)}>
              Next Story
            </button>
          </div>
        </div>
      </section>

      <section className="career-recruitment">
        <div className="form-container">
          <h2>Apply for Full-Time</h2>
          <p className="form-subtext">We're looking for people who want to build careers at the intersection of ecology, law, education, and community.</p>
          <form className="recruitment-form">
            <div className="form-grid">
              <div className="form-field">
                <label>Full Name</label>
                <input type="text" placeholder="Your full name" required />
              </div>
              <div className="form-field">
                <label>Email Address</label>
                <input type="email" placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label>Phone Number</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" required />
              </div>
              <div className="form-field">
                <label>Years of Relevant Experience</label>
                <input type="text" placeholder="e.g. 4 years" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label>Domain / Specialisation</label>
                <select required>
                  <option value="">Select your primary domain</option>
                  <option>Environmental Law & Policy</option>
                  <option>Environmental Education</option>
                  <option>Community Organising</option>
                  <option>Research & Documentation</option>
                  <option>Communications & Outreach</option>
                  <option>Project Management</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-field">
                <label>Current or Most Recent Organisation</label>
                <input type="text" placeholder="Organisation name" />
              </div>
            </div>
            <div className="form-field">
              <label>LinkedIn / Portfolio URL</label>
              <input type="url" placeholder="https://" />
            </div>
            <div className="form-field">
              <label>Preferred Location / Open to Relocation?</label>
              <input type="text" placeholder="e.g. Ahmedabad, open to relocation" />
            </div>
            <div className="form-field">
              <label>Describe one environmental issue in Gujarat you feel is critically under-addressed</label>
              <textarea rows="3" placeholder="Be specific — what is the problem and what needs to happen?"></textarea>
            </div>
            <div className="form-field">
              <label>What is your long-term vision for this role?</label>
              <textarea rows="4" placeholder="Tell us how you see your work here contributing to lasting change..."></textarea>
            </div>
            <button type="submit" className="submit-btn ft-btn">
              Submit Application <Send size={16} />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
