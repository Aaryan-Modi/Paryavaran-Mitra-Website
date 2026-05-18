import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import { submitApplication, useOpenings } from '../lib/useOpenings';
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
  const [formStatus, setFormStatus] = useState("");
  const { openings } = useOpenings("full-time");

  async function handleSubmit(event) {
    event.preventDefault();
    setFormStatus("");
    const { error } = await submitApplication(event.currentTarget, "full-time");
    if (error) {
      setFormStatus("Application could not be saved to the database. Please email us directly if this persists.");
    } else {
      setFormStatus("Application saved. Thank you for applying.");
      event.currentTarget.reset();
    }
  }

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
            <p>Our full-time members have grown from project leads to environmental pioneers, shaping policy, law, and practice across Gujarat.</p>
          </div>
          <div className="editorial-stack">
            {fullTimeExp.map((exp, idx) => (
              <div key={idx} className={`exp-card ${idx === currentSlide ? "active" : "hidden"}`}>
                <img src={exp.img} alt={exp.name} />
                <div className="exp-quote">
                  <p>"{exp.text}"</p>
                  <h4>{exp.name} - {exp.role}</h4>
                </div>
              </div>
            ))}
            <button className="stack-next ft-btn" onClick={() => setCurrentSlide((currentSlide + 1) % fullTimeExp.length)}>
              Next Story
            </button>
          </div>
        </div>
      </section>

      {openings.length ? (
        <section className="career-openings">
          <div className="career-openings__inner">
            <h2>Open Full-Time Roles</h2>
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
          <h2>Apply for Full-Time</h2>
          <p className="form-subtext">We're looking for people who want to build careers at the intersection of ecology, law, education, and community.</p>
          <form className="recruitment-form" onSubmit={handleSubmit}>
            {openings.length ? (
              <div className="form-field">
                <label>Role Applying For</label>
                <select name="opening_id">
                  <option value="">General full-time application</option>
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
                <input name="phone" type="tel" placeholder="+91 XXXXX XXXXX" required />
              </div>
              <div className="form-field">
                <label>Years of Relevant Experience</label>
                <input name="experience" type="text" placeholder="e.g. 4 years" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label>Domain / Specialisation</label>
                <select name="domain" required>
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
                <input name="organization" type="text" placeholder="Organisation name" />
              </div>
            </div>
            <div className="form-field">
              <label>LinkedIn / Portfolio URL</label>
              <input name="portfolio" type="url" placeholder="https://" />
            </div>
            <div className="form-field">
              <label>Preferred Location / Open to Relocation?</label>
              <input name="location" type="text" placeholder="e.g. Ahmedabad, open to relocation" />
            </div>
            <div className="form-field">
              <label>Describe one environmental issue in Gujarat you feel is critically under-addressed</label>
              <textarea name="issue" rows="3" placeholder="Be specific - what is the problem and what needs to happen?"></textarea>
            </div>
            <div className="form-field">
              <label>What is your long-term vision for this role?</label>
              <textarea name="vision" rows="4" placeholder="Tell us how you see your work here contributing to lasting change..."></textarea>
            </div>
            <button type="submit" className="submit-btn ft-btn">
              Submit Application <Send size={16} />
            </button>
            {formStatus ? <p className="form-status">{formStatus}</p> : null}
          </form>
        </div>
      </section>
    </div>
  );
}
