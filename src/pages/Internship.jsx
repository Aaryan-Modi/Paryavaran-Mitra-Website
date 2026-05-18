import React, { useState } from 'react';
import { Send, Zap, GraduationCap, Award } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import { submitApplication, useOpenings } from '../lib/useOpenings';
import './CareerPages.css';

const internExperiences = [
  {
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800",
    name: "Akshay Menon",
    role: "S.P. Jain Institute of Management and Research",
    text: "Field visits and community drives made the organisation's grassroots environmental work visible in a way classroom learning could not."
  },
  {
    img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800",
    name: "Sarbajeet Jena",
    role: "Indian Institute of Foreign Trade, Kolkata",
    text: "The internship included EIA report reading, environmental public hearing records, research work, and direct mentoring from the team."
  }
];

export default function Internship() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formStatus, setFormStatus] = useState("");
  const { openings } = useOpenings("internship");

  async function handleSubmit(event) {
    event.preventDefault();
    setFormStatus("");
    const { error } = await submitApplication(event.currentTarget, "internship");
    if (error) {
      setFormStatus("Application could not be saved to the database. Please email us directly if this persists.");
    } else {
      setFormStatus("Application saved. Thank you for applying.");
      event.currentTarget.reset();
    }
  }

  return (
    <div className="career-subpage in-theme">
      <PageHero
        eyebrow="Internship Program"
        title="Nurturing Future Leaders"
        subtitle="Internships for students across disciplines to learn environmental law, advocacy, education, research, and field documentation."
        bgImage="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920"
      >
        <div className="career-hero-features">
          <span><GraduationCap size={15} /> Mentorship</span>
          <span><Award size={15} /> Field Exposure</span>
          <span><Zap size={15} /> Research</span>
        </div>
      </PageHero>

      <section className="career-experience">
        <div className="exp-inner">
          <div className="exp-text-side">
            <h2>Student Stories</h2>
            <p>
              Paryavaran Mitra has hosted interns for more than 15 years,
              including around 143 students in the last 10 years from 23
              universities and over 5 countries.
            </p>
          </div>
          <div className="editorial-stack">
            {internExperiences.map((exp, idx) => (
              <div key={idx} className={`exp-card ${idx === currentSlide ? "active" : "hidden"}`}>
                <img src={exp.img} alt={exp.name} />
                <div className="exp-quote">
                  <p>"{exp.text}"</p>
                  <h4>- {exp.name}, {exp.role}</h4>
                </div>
              </div>
            ))}
            <button className="stack-next in-btn" onClick={() => setCurrentSlide((currentSlide + 1) % internExperiences.length)}>
              Next Story
            </button>
          </div>
        </div>
      </section>

      {openings.length ? (
        <section className="career-openings">
          <div className="career-openings__inner">
            <h2>Open Internship Opportunities</h2>
            <div className="career-openings__grid">
              {openings.map((opening) => (
                <article className="career-opening-card" key={opening.id}>
                  <span>{opening.department || "Internship"}</span>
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
          <h2>Apply for Internship</h2>
          <p className="form-subtext">
            Young students from India and abroad can apply. We accept students
            from environmental science, environmental engineering, law,
            journalism, social work, management, and allied disciplines.
          </p>
          <p className="form-subtext">
            Students can also mail their CV with a college permission letter to
            paryavaranmitra@yahoo.com. Duration and working hours are mutually
            decided to balance academic requirements.
          </p>
          <form className="recruitment-form" onSubmit={handleSubmit}>
            {openings.length ? (
              <div className="form-field">
                <label>Opportunity Applying For</label>
                <select name="opening_id">
                  <option value="">General internship application</option>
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
                <label>College / University</label>
                <input name="institution" type="text" placeholder="Institution name" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label>Stream / Major</label>
                <input name="stream" type="text" placeholder="e.g. Environmental Science, Law, Journalism" required />
              </div>
              <div className="form-field">
                <label>Current Year of Study</label>
                <select name="study_year" required>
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
                <select name="duration" required>
                  <option value="">Select duration</option>
                  <option>4-6 weeks</option>
                  <option>2 months</option>
                  <option>3 months</option>
                  <option>6 months</option>
                  <option>Open to discussion</option>
                </select>
              </div>
              <div className="form-field">
                <label>Preferred Start Period</label>
                <input name="start_period" type="text" placeholder="e.g. June 2026, flexible" />
              </div>
            </div>
            <div className="form-field">
              <label>Which area of our work interests you most?</label>
              <select name="interest_area" required>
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
              <textarea name="prior_work" rows="2" placeholder="Clubs, projects, volunteer work, research, or informal experience..."></textarea>
            </div>
            <div className="form-field">
              <label>What specific environmental issue are you most passionate about and why?</label>
              <textarea name="environmental_issue" rows="4" placeholder="Be honest and specific. We are interested in your thinking and commitment."></textarea>
            </div>
            <button type="submit" className="submit-btn in-btn">
              Apply for Internship <Send size={16} />
            </button>
            {formStatus ? <p className="form-status">{formStatus}</p> : null}
          </form>
        </div>
      </section>
    </div>
  );
}
