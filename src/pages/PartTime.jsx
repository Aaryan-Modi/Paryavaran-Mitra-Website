import React, { useState } from 'react';
import { Send, Clock, Laptop, CheckCircle } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import { submitApplication, useOpenings } from '../lib/useOpenings';
import SEO from '../components/SEO/SEO';
import './CareerPages.css';

export default function PartTime() {
  const [formStatus, setFormStatus] = useState("");
  const { openings } = useOpenings("part-time");

  async function handleSubmit(event) {
    event.preventDefault();
    // Capture the form now: React clears event.currentTarget after the await,
    // which made reset() throw.
    const form = event.currentTarget;
    setFormStatus("");
    const { error } = await submitApplication(form, "part-time");
    if (error) {
      setFormStatus(
        error.code?.startsWith("resume_")
          ? `${error.message} Your form was not submitted — please try again, or email your CV to us directly.`
          : "Inquiry could not be saved to the database. Please email us directly if this persists.",
      );
    } else {
      setFormStatus("Inquiry saved. Thank you for reaching out.");
      form.reset();
    }
  }

  return (
    <main className="career-subpage pt-theme">
      <SEO
        title="Part-Time Opportunities"
        description="Part-time positions at Paryavaran Mitra for environmental advocates, educators, and communicators."
        path="/contribute/part-time"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "Contribute", url: "/contribute" }, { name: "Part-Time", url: "/contribute/part-time" }]}
      />
      <PageHero
        eyebrow="Expertise-Led"
        title="Flexible Contribution"
        subtitle="Designed for consultants, specialists, and advisors who want to drive change on their own terms."
        bgImage="/gallery/12-gallery.jpg"
      >
        <div className="career-hero-features">
          <span><Clock size={15} /> Flexible Hours</span>
          <span><Laptop size={15} /> Hybrid / Remote</span>
          <span><CheckCircle size={15} /> Expert Roles</span>
        </div>
      </PageHero>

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
                <label htmlFor="pt-opening_id">Role Applying For</label>
                <select id="pt-opening_id" name="opening_id">
                  <option value="">General part-time inquiry</option>
                  {openings.map((opening) => (
                    <option key={opening.id} value={opening.id}>{opening.title}</option>
                  ))}
                </select>
              </div>
            ) : null}
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="pt-name">Full Name</label>
                <input id="pt-name" name="name" type="text" placeholder="Your full name" required />
              </div>
              <div className="form-field">
                <label htmlFor="pt-email">Email Address</label>
                <input id="pt-email" name="email" type="email" placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="pt-phone">Phone Number</label>
                <input id="pt-phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="form-field">
                <label htmlFor="pt-professional_role">Professional Title / Role</label>
                <input id="pt-professional_role" name="professional_role" type="text" placeholder="e.g. Environmental Lawyer, GIS Analyst" required />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="pt-domain">Primary Domain of Expertise</label>
              <select id="pt-domain" name="domain" required>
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
              <label htmlFor="pt-contribution">What specific contribution do you have in mind?</label>
              <textarea id="pt-contribution" name="contribution" rows="3" placeholder="e.g. Legal research, curriculum design, documentation, communications..."></textarea>
            </div>
            <div className="form-field">
              <label htmlFor="pt-resume">Resume / CV <span className="form-field__optional">(optional — PDF or Word, max 5 MB)</span></label>
              <input id="pt-resume" name="resume" type="file" accept=".pdf,.doc,.docx" className="form-input-file" />
            </div>
            <button type="submit" className="submit-btn pt-btn">
              Send Inquiry <Send size={16} />
            </button>
            {formStatus ? <p className="form-status" role="status">{formStatus}</p> : null}
          </form>
        </div>
      </section>
    </main>
  );
}
