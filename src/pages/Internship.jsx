import React, { useState } from 'react';
import { Send, Zap, GraduationCap, Award } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import PersonModal from '../components/PersonModal/PersonModal';
import { submitApplication, useOpenings } from '../lib/useOpenings';
import './CareerPages.css';

const internExperiences = [
  {
    img: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/OjasX-150x150-1.jpg",
    name: "Akshay Menon",
    role: "S.P. Jain Institute of Management and Research, Mumbai",
    text: "Field visits and community drives made the organisation's grassroots environmental work visible in a way classroom learning could not.",
    detail: [
      "Akshay Menon interned with Paryavaran Mitra from 7 March to 6 April 2018 as part of the Post Graduate Diploma in Management programme at S.P. Jain Institute of Management and Research, Mumbai.",
      "His original internship note highlights field visits, community drives and the everyday stories of the Paryavaran Mitra team as the most eye-opening parts of the experience.",
      "He worked on strategizing and strengthening the Green Catalyst programme, which nurtures youth for environment protection. He described NGO management as different from business management, with each challenge becoming a learning opportunity."
    ]
  },
  {
    img: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/ankit_yadav_pp-150x150-1.jpg",
    name: "Ankit Yadav",
    role: "S.P. Jain Institute of Management and Research, Mumbai",
    text: "The internship offered freedom to choose how to tackle real environmental and organizational problems.",
    detail: [
      "Ankit Yadav interned with Paryavaran Mitra for one month from March 2018 to April 2018 as part of his college social project.",
      "His testimonial describes the internship model as a two-way road where both the organization and student interns gain. He worked on a wide variety of tasks that complemented and expanded his knowledge and skills.",
      "He especially valued the work culture: interns were given freedom to innovate, think creatively and choose practical ways to approach assigned problems, with mentors available for guidance."
    ]
  },
  {
    img: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/Sarbajeet.jpg",
    name: "Mitchelle Simon",
    role: "Christ University, Bangalore",
    text: "Reporting, documentation and creative communication work were matched to her media and communication background.",
    detail: [
      "Mitchelle Simon joined from Christ University, Bangalore, as a first-year M.A. Media and Communication Studies student for a one-month internship from 10 April to 10 May 2017.",
      "Her original note says the organization used interns' skills and talents according to their study background and majors.",
      "As a media and communication student, she contributed through reporting, documentation and creative ideas, while learning from team members and being treated as an equal in the organization."
    ]
  },
  {
    img: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/esha.jpg",
    name: "Sarbajeet Jena",
    role: "Indian Institute of Foreign Trade, Kolkata",
    text: "The internship included EIA report reading, environmental public hearing records, research work, and direct mentoring from the team.",
    detail: [
      "Sarbajeet Jena, an MBA International Business student at the Indian Institute of Foreign Trade, Kolkata, interned from 10 December 2020 to 20 January 2021.",
      "He worked on understanding EIA reports and identifying relevant portions for the objective of participation in Environmental Public Hearings held in Gujarat during 2019.",
      "His original experience note credits his mentor and Paryavaran Mitra Director Mahesh Pandya for guidance, freedom to explore ideas and support through ongoing research work. He wrote that the internship helped him gain a wider perspective on social initiatives and exhibit managerial skills toward social goals."
    ]
  },
  {
    img: "",
    name: "Eesha Mishra",
    role: "B.Sc. Medical, Chandigarh",
    text: "She worked with mentors, attended webinars and learned how youth can participate in environmental action.",
    detail: [
      "Eesha Mishra interned with Paryavaran Mitra for two months from February 2021 to April 2021.",
      "Her original note says the experience was full of learning: she was involved in her assignment, learned about the organization and attended webinars on important topics.",
      "She valued mentor guidance and participation in different activities, especially the organization's work of involving youth in environment-related activities and encouraging them to contribute to environmental protection."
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
        bgImage="https://paryavaranmitra.org.in/wp-content/uploads/2024/07/02.jpg"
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

      <PersonModal
        isOpen={Boolean(selectedExperience)}
        onClose={() => setSelectedExperience(null)}
        person={selectedExperience ? {
          name: selectedExperience.name,
          role: selectedExperience.role,
          photoUrl: selectedExperience.img,
          bio: selectedExperience.detail,
        } : null}
      />
    </div>
  );
}
