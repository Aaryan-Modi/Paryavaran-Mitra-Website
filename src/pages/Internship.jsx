import React, { useState } from 'react';
import { Send, Zap, GraduationCap, Award } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import './CareerPages.css';

const internExperiences = [
  {
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    name: "Sneha Kapoor",
    role: "Green Catalyst Intern",
    text: "This wasn't just an internship — it was a real leadership test. I led a plantation drive for 500 students and wrote the proposal myself."
  },
  {
    img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6",
    name: "Aaryan Verma",
    role: "Eco-Club Intern",
    text: "Working with municipal schools showed me the actual power of environmental education — not the classroom version, but the street-level one."
  }
];

export default function Internship() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="career-subpage in-theme">
      <PageHero
        eyebrow="The Green Catalyst"
        title="Nurturing Future Leaders"
        subtitle="Hands-on field experience, direct mentorship, and a platform to launch your own eco-initiatives."
        bgImage="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920"
      >
        <div className="career-hero-features">
          <span><GraduationCap size={15} /> Mentorship</span>
          <span><Award size={15} /> Certification</span>
          <span><Zap size={15} /> Field Work</span>
        </div>
      </PageHero>

      <section className="career-experience">
        <div className="exp-inner">
          <div className="exp-text-side">
            <h2>Student Stories</h2>
            <p>Our interns don't observe — they lead. Students from across India are becoming catalysts for real, measurable change.</p>
          </div>
          <div className="editorial-stack">
            {internExperiences.map((exp, idx) => (
              <div key={idx} className={`exp-card ${idx === currentSlide ? "active" : "hidden"}`}>
                <img src={exp.img} alt={exp.name} />
                <div className="exp-quote">
                  <p>"{exp.text}"</p>
                  <h4>— {exp.name}, {exp.role}</h4>
                </div>
              </div>
            ))}
            <button className="stack-next in-btn" onClick={() => setCurrentSlide((currentSlide + 1) % internExperiences.length)}>
              Next Story
            </button>
          </div>
        </div>
      </section>

      <section className="career-recruitment">
        <div className="form-container">
          <h2>Apply for Internship</h2>
          <p className="form-subtext">We accept students across disciplines — ecology, law, journalism, design, and more. What matters is genuine curiosity and willingness to get into the field.</p>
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
                <label>College / University</label>
                <input type="text" placeholder="Institution name" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label>Stream / Major</label>
                <input type="text" placeholder="e.g. Environmental Science, Law, Journalism" required />
              </div>
              <div className="form-field">
                <label>Current Year of Study</label>
                <select required>
                  <option value="">Select year</option>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>Final Year</option>
                  <option>Postgraduate</option>
                </select>
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label>Preferred Duration</label>
                <select required>
                  <option value="">Select duration</option>
                  <option>4–6 weeks</option>
                  <option>2 months</option>
                  <option>3 months</option>
                  <option>6 months</option>
                  <option>Open to discussion</option>
                </select>
              </div>
              <div className="form-field">
                <label>Preferred Start Period</label>
                <input type="text" placeholder="e.g. June 2025, flexible" />
              </div>
            </div>
            <div className="form-field">
              <label>Which area of our work interests you most?</label>
              <select required>
                <option value="">Select an area</option>
                <option>Environmental Public Hearings</option>
                <option>Awareness & Education Programs</option>
                <option>Legal Research & Advocacy</option>
                <option>Community Outreach</option>
                <option>Documentation & Publications</option>
                <option>Digital / Media / Communications</option>
              </select>
            </div>
            <div className="form-field">
              <label>Have you done any prior environmental or social work?</label>
              <textarea rows="2" placeholder="Clubs, projects, volunteer work, research — even informal experience counts..."></textarea>
            </div>
            <div className="form-field">
              <label>What specific environmental issue are you most passionate about — and why?</label>
              <textarea rows="4" placeholder="Be honest and specific. We're more interested in your thinking than the 'right' answer..."></textarea>
            </div>
            <button type="submit" className="submit-btn in-btn">
              Apply as Green Catalyst <Send size={16} />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
