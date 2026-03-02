import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ openDonate }) => {
    const [isScrolled, setIsScrolled] = useState(false);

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
        handleScroll(); // Initial check
        
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // These map to the actual IDs in your components
    const tabs = [
        { name: 'Impact', id: 'impact' },
        { name: 'History', id: 'timeline' },
        { name: 'What We Do', id: 'work' },
        { name: 'Why Now', id: 'why-now' }
    ];

    const handleScrollToSection = (e, sectionId) => {
        e.preventDefault();
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className={`navbar ${isScrolled ? 'translucent' : ''}`}>
            <div className="navbar-container">
                {/* Scroll to top when clicking the logo */}
                <a href="#" className="navbar-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                    <h1>Paryavaran Mitra</h1>
                </a>

                <div className="navbar-links">
                    {tabs.map((tab) => (
                        <div key={tab.name} className="nav-item">
                            <a 
                                href={`#${tab.id}`} 
                                className="nav-link"
                                onClick={(e) => handleScrollToSection(e, tab.id)}
                            >
                                {tab.name}
                            </a>
                        </div>
                    ))}
                </div>

                <button className="donate-btn" onClick={openDonate || (() => document.getElementById("footer")?.scrollIntoView({ behavior: 'smooth' }))}>
                    Donate
                </button>
            </div>
        </nav>
    );
};

export default Navbar;