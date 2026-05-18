import React, { useState } from 'react';
import { Send, Clock, Laptop, CheckCircle } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import { submitApplication, useOpenings } from '../lib/useOpenings';
import './CareerPages.css';

const ptExperiences = [
  {
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    name: "Dr. Rohit Sharma",
    role: "GIS Consultant",
    text: "Contributing 15 hours a week lets me bring real technical expertise to on-ground problems without stepping away from my own research."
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
  const [formStatus, setFormStatus] = useState("");
  const { openings } = useOpenings("part-time");

  async function handleSubmit(event) {
    event.preventDefault();
    setFormStatus("");
    const { error } = await submitApplication(event.currentTarget, "part-time");
    if (error) {
      setFormStatus("Inquiry could not be saved to the database. Please email us directly if this persists.");
    } else {
      setFormStatus("Inquiry saved. Thank you for reaching out.");
      event.currentTarget.reset();
    }
  }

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
                  <h4>- {exp.name}, {exp.role}</h4>
                </div>
              </div>
            ))}
            <button className="stack-next pt-btn" onClick={() => setCurrentSlide((currentSlide + 1) % ptExperiences.length)}>
              Next Story
            </button>
          </div>
        </div>
      </section>

      {openings.length ? (
        <section className="career-openings">
          <div className="career-openings__inner">
            <h2>Open Part-Time Roles</h2>
            <div className="career-openings__grid">
              {openings.map((opening) => (
                <article className="career-opening-card" key={opening.id}>
                  <span>{opening.department || "Open role"}</span>
                  <h3>{opening.title}</h3>
                  <p>{opening.description}</p>
                  {opening.deadline ? <p>Deadline: {opening.deadline}</p> : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="career-recruitment">
        <div className="form-container">
          <h2>Apply for Part-Time</h2>
          <p className="form-subtext">Tell us how your expertise could address a specific need in our work.</p>
          <form className="recruitment-form" onSubmit={handleSubmit}>
            {openings.length ? (
              <div className="form-field">
                <label>Role Applying For</label>
                <select name="opening_id">
                  <option value="">General part-time inquiry</option>
                  {openings.map((opening) => (
                    <option key={opening.id} value={opening.id}>{opening.title}</option>
                  ))}
                </select>
              </div>
            ) : null}
            <div className="form-grid">
              <div className="form-field">
                <label>Full Name</label>
                <input name="name" type="text" placeholder="Your full name" required />
              </div>
              <div className="form-field">
                <label>Email Address</label>
                <input name="email" type="email" placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label>Phone Number</label>
                <input name="phone" type="tel" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="form-field">
                <label>Professional Title / Role</label>
                <input name="professional_role" type="text" placeholder="e.g. Environmental Lawyer, GIS Analyst" required />
              </div>
            </div>
            <div className="form-field">
              <label>Primary Domain of Expertise</label>
              <select name="domain" required>
                <option value="">Select domain</option>
                <option>Environmental Law</option>
                <option>GIS / Remote Sensing</option>
                <option>Policy & Governance</option>
                <option>Education & Training</option>
                <option>Communications / Media</option>
                <option>Technology & Data</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-field">
              <label>What specific contribution do you have in mind?</label>
              <textarea name="contribution" rows="3" placeholder="e.g. Legal research, curriculum design, documentation, communications..."></textarea>
            </div>
            <button type="submit" className="submit-btn pt-btn">
              Send Inquiry <Send size={16} />
            </button>
            {formStatus ? <p className="form-status">{formStatus}</p> : null}
          </form>
        </div>
      </section>
    </div>
  );
}
