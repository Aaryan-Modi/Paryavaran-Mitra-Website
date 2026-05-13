import React, { useState } from 'react';
import { Send, Clock, Laptop, CheckCircle } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import './CareerPages.css';

const ptExperiences = [
  {
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    name: "Dr. Rohit Sharma",
    role: "GIS Consultant",
    text: "Contributing 15 hours a week lets me bring real technical expertise to on-ground problems — without stepping away from my own research."
  },
  {
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    name: "Meera Deshmukh",
    role: "Policy Consultant",
    text: "The flexible culture here is perfect for professionals who want meaningful impact without a 9-to-5 desk commitment."
  }
];

export default function PartTime() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="career-subpage pt-theme">
      <PageHero
        eyebrow="Expertise-Led"
        title="Flexible Contribution"
        subtitle="Designed for consultants, specialists, and advisors who want to drive change on their own terms."
        bgImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1920"
      >
        <div className="career-hero-features">
          <span><Clock size={15} /> Flexible Hours</span>
          <span><Laptop size={15} /> Hybrid / Remote</span>
          <span><CheckCircle size={15} /> Expert Roles</span>
        </div>
      </PageHero>

      <section className="career-experience">
        <div className="exp-inner">
          <div className="exp-text-side">
            <h2>Specialised Impact</h2>
            <p>Meet the experts who bridge high-level strategy and grassroots implementation through flexible, focused collaboration.</p>
          </div>
          <div className="editorial-stack">
            {ptExperiences.map((exp, idx) => (
              <div key={idx} className={`exp-card ${idx === currentSlide ? "active" : "hidden"}`}>
                <img src={exp.img} alt={exp.name} />
                <div className="exp-quote">
                  <p>"{exp.text}"</p>
                  <h4>— {exp.name}, {exp.role}</h4>
                </div>
              </div>
            ))}
            <button className="stack-next pt-btn" onClick={() => setCurrentSlide((currentSlide + 1) % ptExperiences.length)}>
              Next Story
            </button>
          </div>
        </div>
      </section>

      <section className="career-recruitment">
        <div className="form-container">
          <h2>Apply for Part-Time</h2>
          <p className="form-subtext">Tell us how your expertise could address a specific need in our work — we tailor engagements to the person, not a job description.</p>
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
                <input type="tel" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="form-field">
                <label>Professional Title / Role</label>
                <input type="text" placeholder="e.g. Environmental Lawyer, GIS Analyst" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label>Current Organisation (if applicable)</label>
                <input type="text" placeholder="Organisation or institution" />
              </div>
              <div className="form-field">
                <label>Available Hours per Week</label>
                <select required>
                  <option value="">Select availability</option>
                  <option>Up to 10 hours</option>
                  <option>10–20 hours</option>
                  <option>20–30 hours</option>
                  <option>Project-based only</option>
                </select>
              </div>
            </div>
            <div className="form-field">
              <label>Primary Domain of Expertise</label>
              <select required>
                <option value="">Select domain</option>
                <option>Environmental Law</option>
                <option>GIS / Remote Sensing</option>
                <option>Policy & Governance</option>
                <option>Education & Training</option>
                <option>Communications / Media</option>
                <option>Water & Soil Science</option>
                <option>Finance / Fundraising</option>
                <option>Technology & Data</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-field">
              <label>Preferred mode of engagement</label>
              <select>
                <option value="">Select preference</option>
                <option>Remote only</option>
                <option>Hybrid (occasional field visits)</option>
                <option>On-site when required</option>
              </select>
            </div>
            <div className="form-field">
              <label>Describe your current professional commitments</label>
              <textarea rows="3" placeholder="Help us understand your schedule and constraints so we can propose the right fit..."></textarea>
            </div>
            <div className="form-field">
              <label>What specific contribution do you have in mind?</label>
              <textarea rows="3" placeholder="e.g. Legal research on industrial pollution cases, curriculum design for municipal schools..."></textarea>
            </div>
            <button type="submit" className="submit-btn pt-btn">
              Send Inquiry <Send size={16} />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
