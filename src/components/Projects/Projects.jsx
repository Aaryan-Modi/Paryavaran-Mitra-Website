import "./Projects.css";

const projects = [
    {
        id: "local-to-global",
        title: "From LOCAL to GLOBAL",
        subtitle: "Strengthening Youth-Led Action for a Clean Environment",
        body: "Supported by the Federal Ministry for Economic Cooperation and Development (BMZ), Germany, this project empowers young environmental leaders. Currently active in 13 states across India, it focuses on Knowledge, Action, and Policy Influence to support youth as agents of change at local, national, and regional levels.",
    },
    {
        id: "samvaad",
        title: "SAMVAAD (Webinar Series)",
        subtitle: "Talk to Talk during COVID-19",
        body: "Launched in May 2020 by Green Catalyst members in response to pandemic restrictions, SAMVAAD was an online series featuring expert interactive sessions on pressing ecological issues. We successfully completed 25 webinars in collaboration with The Raah Foundation and Gujarat Vidyapith.",
    },
    {
        id: "green-catalyst",
        title: "Green Catalyst Programme",
        subtitle: "Our flagship youth-led initiative.",
        body: "We train enthusiastic college students from diverse disciplines to become informed changemakers. Green Catalysts independently design public discussions, community outreach, and environmental observances. In 2026 the programme received the Climate Change Award 2026-27 from the Climate Change Department, Government of Gujarat.",
    },
    {
        id: "carbon-markets",
        title: "International Carbon Markets in India",
        subtitle: "Reforming offset mechanisms.",
        body: "In partnership with Carbon Market Watch, we examine the implications of international carbon markets for India. We advocate for strong safeguards, transparent rules, effective grievance mechanisms, and active civil society monitoring to ensure carbon markets genuinely contribute to sustainable development.",
    },
    {
        id: "uk-india",
        title: "UK–India Collaborative Research",
        subtitle: "Land Acquisition, Rehabilitation and Resettlement.",
        body: "Funded by the British Academy (2020) and led by Northumbria University, UK, this 18-month collaborative study critically examines the implementation and impact of Rehabilitation and Resettlement (R&R) provisions on vulnerable poor communities under the LARR Act.",
    },
    {
        id: "covid-rollback",
        title: "Industry Rollback & COVID-19",
        subtitle: "Environmental policy compliance in Gujarat.",
        body: "As the Gujarat Government resumed industrial operations amid lockdown, we conducted extensive research documenting policy changes affecting labour rights, industrial safety, and environmental protection. Our report provided policy recommendations promoting SDGs 3, 6, 8, 11, 13, 14 and 15.",
    }
];

export default function Projects() {
    return (
        <section className="projects" id="projects">
            <div className="projects__intro">
                <p className="projects__eyebrow">Our Projects</p>
                <h2 className="projects__heading">From Local initiatives to Global impact.</h2>
            </div>

            <div className="projects__grid">
                {projects.map((project) => (
                    <div key={project.id} className="projects__card">
                        <h3 className="projects__card-title">{project.title}</h3>
                        <p className="projects__card-subtitle">{project.subtitle}</p>
                        <p className="projects__card-body">{project.body}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
