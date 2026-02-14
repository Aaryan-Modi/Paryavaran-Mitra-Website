import React from 'react';
import ContentSection from '../components/ContentSection';

const AboutUs = () => {
    return (
        <div className="about-us-page">
            <ContentSection id="mission" title="Our Mission" alternate={false}>
                <p>
                    At Paryavaran Mitra, our mission is to foster a society where environmental sustainability is a core value.
                    We strive to empower individuals and communities with knowledge and tools to protect our natural resources.
                    Through advocacy, education, and action, we aim to mitigate the impacts of climate change and preserve
                    biodiversity for future generations.
                </p>
            </ContentSection>

            <ContentSection id="vision" title="Our Vision" alternate={true}>
                <p>
                    We envision a world where humans live in harmony with nature, recognizing the intrinsic value of all living beings.
                    Our vision is a planet where clean air, water, and soil are accessible to all, and where development never comes
                    at the cost of the environment. We see a future driven by renewable energy, zero waste, and conscious consumption.
                </p>
            </ContentSection>

            <ContentSection id="team" title="Our Team" alternate={false}>
                <p>
                    Our team is composed of passionate environmentalists, scientists, educators, and volunteers who are dedicated to making a difference.
                    Led by experienced professionals, we work collaboratively to drive impactful projects across the region.
                </p>
                <div className="team-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
                    {/* Dummy Team Members */}
                    {['Director', 'Project Manager', 'Outreach Coordinator'].map((role, i) => (
                        <div key={i} className="team-member-card" style={{ textAlign: 'center', padding: '1rem', border: '1px solid #eee', borderRadius: '8px' }}>
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#ddd', margin: '0 auto 1rem' }}></div>
                            <h4 style={{ margin: '0.5rem 0', color: 'var(--color-primary-green)' }}>Team Member {i + 1}</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>{role}</p>
                        </div>
                    ))}
                </div>
            </ContentSection>
        </div>
    );
};

export default AboutUs;
