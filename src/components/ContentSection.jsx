import React from 'react';
import './ContentSection.css';

const ContentSection = ({ id, title, children, alternate = false }) => {
    return (
        <section id={id} className={`content-section ${alternate ? 'alternate-bg' : ''}`}>
            <div className="container">
                <h2 className="section-title">{title}</h2>
                <div className="section-content">
                    {children}
                </div>
            </div>
        </section>
    );
};

export default ContentSection;
