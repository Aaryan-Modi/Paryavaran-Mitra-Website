import React from 'react';
import HeroSlider from '../components/HeroSlider';
import StatsSection from '../components/StatsSection';
import ContentSection from '../components/ContentSection';

const Home = () => {
    return (
        <div className="home-page">
            <HeroSlider />
            <StatsSection />

            <ContentSection id="intro" title="Welcome to Paryavaran Mitra" alternate={false}>
                <p>
                    Paryavaran Mitra is a registered non-governmental organization (NGO) working on environmental issues.
                    We are dedicated to the protection and conservation of the environment through education, action, and advocacy.
                    Our mission is to create a sustainable future where humans live in harmony with nature.
                </p>
                <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <div style={{ background: '#f9f9f9', padding: '2rem', borderRadius: '8px' }}>
                        <h3 style={{ marginBottom: '1rem', color: '#333' }}>Our Mission</h3>
                        <p>To empower individuals and communities to take action for environmental conservation.</p>
                    </div>
                    <div style={{ background: '#f9f9f9', padding: '2rem', borderRadius: '8px' }}>
                        <h3 style={{ marginBottom: '1rem', color: '#333' }}>Our Vision</h3>
                        <p>A world where every citizen is a Paryavaran Mitra (Friend of Environment).</p>
                    </div>
                </div>
            </ContentSection>
        </div>
    );
};

export default Home;
