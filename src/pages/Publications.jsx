import React from 'react';
import ContentSection from '../components/ContentSection';

const Publications = () => {
    return (
        <div className="publications-page">
            <ContentSection id="reports" title="Annual Reports" alternate={false}>
                <p>
                    Our annual reports provide a comprehensive overview of our activities, financial performance, and impact.
                    Transparency is key to our operations, and we ensure our stakeholders are well-informed.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
                    {[2023, 2022, 2021].map(year => (
                        <li key={year} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
                            <a href="#" style={{ color: 'var(--color-primary-green)', fontWeight: 'bold' }}>Annual Report {year} (PDF)</a>
                        </li>
                    ))}
                </ul>
            </ContentSection>

            <ContentSection id="newsletters" title="Newsletters" alternate={true}>
                <p>
                    Stay updated with our monthly newsletters featuring stories from the field, environmental news, and upcoming events.
                </p>
                <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
                    {['January - Winter Watch', 'February - Wetlands Day', 'March - Water Day Special'].map((title, i) => (
                        <div key={i} style={{ padding: '1rem', backgroundColor: '#fff', borderRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                            <strong>{title} 2024</strong>
                        </div>
                    ))}
                </div>
            </ContentSection>

            <ContentSection id="blogs" title="Blogs & Articles" alternate={false}>
                <p>
                    Read insightful articles penned by our experts and volunteers on various environmental topics ranging from waste management to wildlife conservation.
                </p>
                <div style={{ marginTop: '2rem' }}>
                    <article style={{ marginBottom: '2rem' }}>
                        <h3 style={{ color: '#333' }}>The Impact of Plastic on Urban Drainage</h3>
                        <p style={{ fontSize: '0.9rem', color: '#888' }}>Published on Feb 10, 2024</p>
                        <p className="summary" style={{ marginTop: '0.5rem' }}>
                            Urban flooding is often exacerbated by clogged drains. This article explores how single-use plastics contribute to this issue...
                        </p>
                    </article>
                    <article>
                        <h3 style={{ color: '#333' }}>Urban Greening: A Necessity, Not a Luxury</h3>
                        <p style={{ fontSize: '0.9rem', color: '#888' }}>Published on Jan 25, 2024</p>
                        <p className="summary" style={{ marginTop: '0.5rem' }}>
                            trees in cities provide more than just shade. They reduce heat islands, improve air quality, and boost mental health...
                        </p>
                    </article>
                </div>
            </ContentSection>
        </div>
    );
};

export default Publications;
