import React, { useState } from 'react';
import { Send, Zap, GraduationCap, Award } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import PersonModal from '../components/PersonModal/PersonModal';
import { submitApplication, useOpenings } from '../lib/useOpenings';
import SEO from '../components/SEO/SEO';
import './CareerPages.css';

const internExperiences = [
  {
    img: "/interns/akshay-menon.jpg",
    name: "Akshay Menon",
    role: "S.P. Jain Institute of Management and Research, Mumbai",
    duration: "1 month — 7 March to 6 April 2018",
    programme: "Post Graduate Diploma in Management",
    text: "Field visits and community drives made the organisation's grassroots environmental work visible in a way classroom learning could not.",
    detail: [
      "Akshay Menon interned with Paryavaran Mitra from 7 March to 6 April 2018 as part of the Post Graduate Diploma in Management programme at S.P. Jain Institute of Management and Research, Mumbai.",
      "His internship note highlights field visits, community drives and the everyday stories of the Paryavaran Mitra team as the most eye-opening parts of the experience.",
      "He worked on strategizing and strengthening the Green Catalyst programme, which nurtures youth for environment protection. He described NGO management as different from business management, with each challenge becoming a learning opportunity.",
      "\"What I take away from my internship is the satisfaction that I derived from working for a truly noble cause. I sincerely hope Paryavaran Mitra continues its environmental activism and influences more and more people to live life in a way that causes minimal damage to the environment.\""
    ]
  },
  {
    img: "/interns/ankit-yadav.jpg",
    name: "Ankit Yadav",
    role: "S.P. Jain Institute of Management and Research, Mumbai",
    duration: "1 month — 7 March to 6 April 2018",
    programme: "Post Graduate Diploma in Management",
    text: "The internship offered freedom to choose how to tackle real environmental and organizational problems.",
    detail: [
      "Ankit Yadav interned with Paryavaran Mitra for one month from March to April 2018 as part of his college social project.",
      "His testimonial describes the internship model as a two-way road where both the organization and student interns stand to gain. He worked on a wide variety of tasks that complemented and enhanced his knowledge scope and skills.",
      "He especially valued the work culture: interns were given freedom to innovate, think creatively and choose practical ways to approach assigned problems, with mentors always on hand to guide them.",
      "\"I would be more than willing to help the NGO in any capacity possible in the future, such has been their impact on me.\""
    ]
  },
  {
    img: null,
    name: "Mitchelle Simon",
    role: "Christ University, Bangalore",
    duration: "1 month — 10 April to 10 May 2017",
    programme: "1st Year, M.A. in Media and Communication Studies",
    text: "Reporting, documentation and creative communication work were matched to her media and communication background.",
    detail: [
      "Mitchelle Simon joined from Christ University, Bangalore, as a first-year M.A. Media and Communication Studies student for a one-month internship from 10 April to 10 May 2017.",
      "Her note says the organization used interns' skills and talents based on their study background and majors. As a media and communication student, her trait was reporting and documentation, along with a few creative ideas wherever needed.",
      "\"I was welcomed as an equal, made beautiful relations with the members and each taught me so much about their work in hand.\""
    ]
  },
  {
    img: "/interns/sarbajeet-jena.jpg",
    name: "Sarbajeet Jena",
    role: "Indian Institute of Foreign Trade, Kolkata",
    duration: "10 December 2020 to 20 January 2021",
    programme: "MBA (International Business) — B.Tech–M.Tech Dual degree, NIT Rourkela",
    text: "The internship included EIA report reading, environmental public hearing records, research work, and direct mentoring from the team.",
    detail: [
      "Sarbajeet Jena interned from 10 December 2020 to 20 January 2021 at the Indian Institute of Foreign Trade, Kolkata.",
      "He worked on understanding EIA reports and identifying relevant portions for the objective of participation in Environmental Public Hearings held in Gujarat during 2019, learning crucial socio-economic impacts of the EPH process.",
      "He credits his mentor and Paryavaran Mitra Director Mahesh Pandya for guidance and freedom to explore new ideas. During the internship he gained a greater perspective towards social causes and was able to exhibit managerial skill towards the attainment of social goals.",
      "\"I would definitely recommend the organization to other students in future — it will provide great learning experience especially if you are from an MBA background.\""
    ]
  },
  {
    img: "/interns/eesha-mishra.jpg",
    name: "Eesha Mishra",
    role: "B.Sc. (Medical), Chandigarh",
    duration: "2 months — February 2021 to April 2021",
    programme: "B.Sc. Medical",
    text: "She worked with mentors, attended webinars and learned how youth can participate in environmental action.",
    detail: [
      "Eesha Mishra interned with Paryavaran Mitra for two months from February to April 2021.",
      "Her experience was full of learning: she was not just involved in her assigned work but also learned about the organization and attended webinars on various important topics.",
      "She had an amazing mentor who guided her on every step and involved her in various activities. She especially appreciated the organization's work involving youth in environment-related activities.",
      "\"They are doing wonderful work by involving youth in environment related activities and encouraging them to do their bit for the environment.\""
    ]
  }
];

const internshipBenefits = [
  {
    title: "Broad exposure",
    description: "Personal development and career exploration through exposure to Paryavaran Mitra's environmental work.",
  },
  {
    title: "Academic fit",
    description: "Assignments can complement academic programmes and career interests across environment, law, journalism, social work and management.",
  },
  {
    title: "Real-life experience",
    description: "Interns receive industry relevance and field-based learning through research, training, advocacy and documentation.",
  },
  {
    title: "Professional network",
    description: "The programme helps interns establish a professional network in the field of environment and social action.",
  },
];

const internResources = [
  {
    title: "Supervisor",
    description: "A professional supervisor helps interns acclimate to the organization, assigns projects and responsibilities, and provides guidance through the internship.",
  },
  {
    title: "Mentor",
    description: "Mentors support transition into the learning environment through discussions on political, social and environmental contexts, career knowledge and networking.",
  },
  {
    title: "Workspace and equipment",
    description: "Required facilities such as workspace, computer, printer, software and hardware support are provided for learning objectives.",
  },
  {
    title: "Exposure visit support",
    description: "Lodging, boarding and transportation expenses for project-related exposure visits are borne by the organization.",
  },
];

const internScope = [
  "Orientation to the organization, its activities, environment and objectives.",
  "Basic training on environment protection, advocacy work and environmental legislations.",
  "Learning how to involve, inform and consult public or project-affected people in planning and decision-making.",
  "Field exposure with the team to understand public participation and strengthen the public hearing process.",
  "Opportunity to attend one or two Environmental Public Hearings during the internship period where feasible.",
  "Research, analysis, article-writing and report-writing for the bi-monthly Paryavaran Mitra magazine.",
  "Monitoring and updating essential data needed for advocacy work or ongoing projects.",
];

export default function Internship() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [formStatus, setFormStatus] = useState("");
  const { openings } = useOpenings("internship");
  const hasOpenRoles = openings.length > 0;

  async function handleSubmit(event) {
    event.preventDefault();
    // Capture the form now: React clears event.currentTarget after the await,
    // which made reset() throw.
    const form = event.currentTarget;
    setFormStatus("");
    const { error } = await submitApplication(form, "internship");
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
    <main className="career-subpage in-theme">
      <SEO
        title="Internships"
        description="Internship programmes at Paryavaran Mitra. Work on real environmental issues alongside experienced practitioners in Ahmedabad."
        path="/contribute/internships"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "Contribute", url: "/contribute" }, { name: "Internships", url: "/contribute/internships" }]}
      />
      <PageHero
        eyebrow="Internship Program"
        title="Nurturing Future Leaders"
        subtitle="Internships for students across disciplines to learn environmental law, advocacy, education, research, and field documentation."
        bgImage="/gallery/02-gallery.jpg"
      >
        <div className="career-hero-features">
          <span><GraduationCap size={15} /> Mentorship</span>
          <span><Award size={15} /> Field Exposure</span>
          <span><Zap size={15} /> Research</span>
        </div>
      </PageHero>

      {hasOpenRoles && (
        <section className="career-experience">
          <div className="exp-inner">
            <div className="exp-text-side">
              <h2>From the Intern's Desk</h2>
              <p>
                Paryavaran Mitra has hosted interns for more than 15 years,
                including around 143 students in the last 10 years from 23
                universities and over 5 countries.
              </p>
              <p style={{ marginTop: "0.75rem", fontSize: "0.9rem", color: "var(--text-mid)" }}>
                Students from environmental science, engineering, law,
                journalism, social work, management and allied fields have
                interned with us.
              </p>
            </div>
            <div className="editorial-stack">
              {internExperiences.map((exp, idx) => (
                <div
                  key={idx}
                  className={`exp-card ${idx === currentSlide ? "active" : "hidden"}`}
                  onClick={() => setSelectedExperience(exp)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") setSelectedExperience(exp);
                  }}
                  role="button"
                  tabIndex={idx === currentSlide ? 0 : -1}
                  aria-label={`Read ${exp.name}'s internship story`}
                >
                  {exp.img ? (
                    <img src={exp.img} alt={exp.name} />
                  ) : (
                    <div className="exp-card__image-note">
                      <span>From the Intern's Desk</span>
                    </div>
                  )}
                  <div className="exp-quote">
                    <p>"{exp.text}"</p>
                    <h4>— {exp.name}</h4>
                    <span className="exp-card__meta">{exp.programme} · {exp.duration}</span>
                  </div>
                </div>
              ))}
              <button
                className="stack-next in-btn"
                onClick={() => setCurrentSlide((currentSlide + 1) % internExperiences.length)}
              >
                Next Story
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="career-openings">
        <div className="career-openings__inner">
          <h2>Internship Benefits</h2>
          <div className="career-openings__grid">
            {internshipBenefits.map((benefit) => (
              <article className="career-opening-card" key={benefit.title}>
                <span>Benefit</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="career-recruitment">
        <div className="form-container">
          <h2>Resources Provided to Interns</h2>
          <p className="form-subtext">
            Paryavaran Mitra supports interns with supervision, mentoring,
            facilities and field exposure so the internship remains a structured
            learning experience.
          </p>
          <div className="career-openings__grid">
            {internResources.map((resource) => (
              <article className="career-opening-card" key={resource.title}>
                <span>Resource</span>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="career-openings">
        <div className="career-openings__inner">
          <h2>General Scope of Work</h2>
          <div className="career-openings__grid">
            {internScope.map((item, index) => (
              <article className="career-opening-card" key={item}>
                <span>Scope {index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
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
                <label htmlFor="in-opening_id">Opportunity Applying For</label>
                <select id="in-opening_id" name="opening_id">
                  <option value="">General internship application</option>
                  {openings.map((opening) => (
                    <option key={opening.id} value={opening.id}>{opening.title}</option>
                  ))}
                </select>
              </div>
            ) : null}
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="in-name">Full Name</label>
                <input id="in-name" name="name" type="text" placeholder="Your full name" required />
              </div>
              <div className="form-field">
                <label htmlFor="in-email">Email Address</label>
                <input id="in-email" name="email" type="email" placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="in-phone">Phone Number</label>
                <input id="in-phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="form-field">
                <label htmlFor="in-institution">College / University</label>
                <input id="in-institution" name="institution" type="text" placeholder="Institution name" required />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="in-stream">Stream / Major</label>
                <input id="in-stream" name="stream" type="text" placeholder="e.g. Environmental Science, Law, Journalism" required />
              </div>
              <div className="form-field">
                <label htmlFor="in-study_year">Current Year of Study</label>
                <select id="in-study_year" name="study_year" required>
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
                <label htmlFor="in-duration">Preferred Duration</label>
                <select id="in-duration" name="duration" required>
                  <option value="">Select duration</option>
                  <option>4-6 weeks</option>
                  <option>2 months</option>
                  <option>3 months</option>
                  <option>6 months</option>
                  <option>Open to discussion</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="in-start_period">Preferred Start Period</label>
                <input id="in-start_period" name="start_period" type="text" placeholder="e.g. June 2026, flexible" />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="in-interest_area">Which area of our work interests you most?</label>
              <select id="in-interest_area" name="interest_area" required>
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
              <label htmlFor="in-prior_work">Have you done any prior environmental or social work?</label>
              <textarea id="in-prior_work" name="prior_work" rows="2" placeholder="Clubs, projects, volunteer work, research, or informal experience..."></textarea>
            </div>
            <div className="form-field">
              <label htmlFor="in-environmental_issue">What specific environmental issue are you most passionate about and why?</label>
              <textarea id="in-environmental_issue" name="environmental_issue" rows="4" placeholder="Be honest and specific. We are interested in your thinking and commitment."></textarea>
            </div>
            <div className="form-field">
              <label htmlFor="in-resume">Resume / CV or College Permission Letter <span className="form-field__optional">(optional — PDF or Word, max 5 MB)</span></label>
              <input id="in-resume" name="resume" type="file" accept=".pdf,.doc,.docx" className="form-input-file" />
            </div>
            <button type="submit" className="submit-btn in-btn">
              Apply for Internship <Send size={16} />
            </button>
            {formStatus ? <p className="form-status" role="status">{formStatus}</p> : null}
          </form>
        </div>
      </section>

      <PersonModal
        isOpen={Boolean(selectedExperience)}
        onClose={() => setSelectedExperience(null)}
        person={selectedExperience ? {
          name: selectedExperience.name,
          role: `${selectedExperience.role} — ${selectedExperience.duration}`,
          photoUrl: selectedExperience.img,
          bio: selectedExperience.detail,
        } : null}
      />
    </main>
  );
}
