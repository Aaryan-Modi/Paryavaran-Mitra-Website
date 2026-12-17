import React, { useState } from 'react';
import { Send } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import { submitApplication, useOpenings } from '../lib/useOpenings';
import SEO from '../components/SEO/SEO';
import './CareerPages.css';

export default function FullTime() {
  const [formStatus, setFormStatus] = useState("");
  const { openings } = useOpenings("full-time");

  async function handleSubmit(event) {
    event.preventDefault();
    // Capture the form now: React clears event.currentTarget after the await,
    // which made reset() throw.
    const form = event.currentTarget;
    setFormStatus("");
    const { error } = await submitApplication(form, "full-time");
    if (error) {
      setFormStatus(
        error.code?.startsWith("resume_")
          ? `${error.message} Your form was not submitted — please try again, or email your CV to us directly.`
          : "Application could not be saved to the database. Please email us directly if this persists.",
      );
    } else {
      setFormStatus("Application saved. Thank you for applying.");
      form.reset();
    }
  }

  return (
    <main className="career-subpage ft-theme">
      <SEO
        title="Full-Time Opportunities"
        description="Full-time roles at Paryavaran Mitra — environmental researchers, programme officers, and field coordinators."
        path="/contribute/full-time"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "Contribute", url: "/contribute" }, { name: "Full-Time", url: "/contribute/full-time" }]}
      />
      <PageHero
        eyebrow="Career Path"
        title="Full-Time Impact"
        subtitle="Join our core mission. Dedicated professionals who commit to long-term environmental restoration and community leadership."
        bgImage="/gallery/06-gallery.jpg"
      >
        {/* Benefit badges ("Health Benefits", "Annual Research Grants",
            "Paid Impact Leave") removed: not confirmed by the NGO. Re-add only
            benefits the NGO actually offers. */}
      </PageHero>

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
                <label htmlFor="ft-opening_id">Role Applying For</label>
                <select id="ft-opening_id" name="opening_id">
                  <option value="">General full-time application</option>
                  {openings.map((opening) => (
                    <option key={opening.id} value={opening.id}>{opening.title}</option>
                  ))}
                </select>
              </div>
            ) : null}
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="ft-name">Full Name</label>
                <input id="ft-name" name="name" type="text" placeholder="Your full name" required />
              </div>
              <div className="form-field">
                <label htmlFor="ft-email">Email Address</label>
                <input id="ft-email" name="email" type="email" placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="ft-phone">Phone Number</label>
                <input id="ft-phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" required />
              </div>
              <div className="form-field">
                <label htmlFor="ft-experience">Years of Relevant Experience</label>
                <input id="ft-experience" name="experience" type="text" placeholder="e.g. 4 years" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="ft-domain">Domain / Specialisation</label>
                <select id="ft-domain" name="domain" required>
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
                <label htmlFor="ft-organization">Current or Most Recent Organisation</label>
                <input id="ft-organization" name="organization" type="text" placeholder="Organisation name" />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="ft-portfolio">LinkedIn / Portfolio URL</label>
              <input id="ft-portfolio" name="portfolio" type="url" placeholder="https://" />
            </div>
            <div className="form-field">
              <label htmlFor="ft-location">Preferred Location / Open to Relocation?</label>
              <input id="ft-location" name="location" type="text" placeholder="e.g. Ahmedabad, open to relocation" />
            </div>
            <div className="form-field">
              <label htmlFor="ft-issue">Describe one environmental issue in Gujarat you feel is critically under-addressed</label>
              <textarea id="ft-issue" name="issue" rows="3" placeholder="Be specific - what is the problem and what needs to happen?"></textarea>
            </div>
            <div className="form-field">
              <label htmlFor="ft-vision">What is your long-term vision for this role?</label>
              <textarea id="ft-vision" name="vision" rows="4" placeholder="Tell us how you see your work here contributing to lasting change..."></textarea>
            </div>
            <div className="form-field">
              <label htmlFor="ft-resume">Resume / CV <span className="form-field__optional">(optional — PDF or Word, max 5 MB)</span></label>
              <input id="ft-resume" name="resume" type="file" accept=".pdf,.doc,.docx" className="form-input-file" />
            </div>
            <button type="submit" className="submit-btn ft-btn">
              Submit Application <Send size={16} />
            </button>
            {formStatus ? <p className="form-status" role="status">{formStatus}</p> : null}
          </form>
        </div>
      </section>
    </main>
  );
}
