import React from 'react';
import ContentSection from '../components/ContentSection';

const Contribute = () => {
    return (
        <div className="contribute-page">
            <ContentSection id="volunteer" title="Volunteer With Us" alternate={false}>
                <p>
                    Join our growing community of volunteers! Whether you can spare a few hours a week or a whole weekend,
                    your time can make a real difference. We have opportunities in field work, event organization, and digital advocacy.
                </p>
                <button style={{ marginTop: '1rem', backgroundColor: 'var(--color-primary-green)', color: 'white', border: 'none' }}>
                    Apply to Volunteer
                </button>
            </ContentSection>

            <ContentSection id="internship" title="Internship Program" alternate={true}>
                <p>
                    Are you a student looking to gain practical experience in the environmental sector? Our internship program
                    offers hands-on learning in project management, research, and community engagement.
                </p>
                <ul style={{ marginTop: '1rem', marginLeft: '1.5rem' }}>
                    <li>Research Intern</li>
                    <li>Communications Intern</li>
                    <li>Field Coordinator Intern</li>
                </ul>
                <p style={{ marginTop: '1rem', fontStyle: 'italic' }}>Email your CV to careers@paryavaranmitra.org.in</p>
            </ContentSection>

            <ContentSection id="partner" title="Partner With Us" alternate={false}>
                <p>
                    We collaborate with corporate organizations, schools, and other NGOs to amplify our impact.
                    If your organization shares our values, let's work together to create a sustainable future.
                </p>
                <div style={{ marginTop: '2rem', padding: '2rem', border: '1px dashed var(--color-accent-gold)', textAlign: 'center' }}>
                    <h3>Corporate Social Responsibility (CSR)</h3>
                    <p>Partner with us for your CSR initiatives and make a tangible impact on the environment.</p>
                </div>
            </ContentSection>
        </div>
    );
};

export default Contribute;
