import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/logo.png';

const Navbar = ({ openDonate }) => {
    const [activeTab, setActiveTab] = useState(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    // Track when the user scrolls down
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        // Check scroll position on mount
        handleScroll();
        
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const tabs = [
        { name: 'Home', path: '/', subtabs: [] },
        { name: 'About Us', path: '/about-us', subtabs: ['Mission', 'Vision', 'Team'] },
        { name: 'Publications', path: '/publications', subtabs: ['Reports', 'Newsletters', 'Blogs'] },
        { name: 'Contribute', path: '/contribute', subtabs: ['Volunteer', 'Internship', 'Partner'] }
    ];

    const handleScrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId.toLowerCase());
        if (element) {
            setTimeout(() => {
                element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    };

    return (
        <nav className={`navbar ${isScrolled ? 'translucent' : ''}`}>
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <img src={logo} alt="Paryavaran Mitra Logo" />
                    <h1>Paryavaran Mitra</h1>
                </Link>

                <div className="navbar-links">
                    {tabs.map((tab) => (
                        <div
                            key={tab.name}
                            className={`nav-item ${location.pathname === tab.path ? 'active' : ''}`}
                            onMouseEnter={() => setActiveTab(tab.name)}
                            onMouseLeave={() => setActiveTab(null)}
                        >
                            <Link to={tab.path} className="nav-link">
                                {tab.name}
                            </Link>
                            {tab.subtabs.length > 0 && (
                                <div className={`dropdown ${activeTab === tab.name ? 'open' : ''}`}>
                                    {tab.subtabs.map(sub => (
                                        <Link
                                            key={sub}
                                            to={`${tab.path}#${sub.toLowerCase()}`}
                                            className="dropdown-item"
                                            onClick={() => handleScrollToSection(sub.toLowerCase())}
                                        >
                                            {sub}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <button className="donate-btn" onClick={openDonate}>Donate</button>
            </div>
        </nav>
    );
};

export default Navbar;