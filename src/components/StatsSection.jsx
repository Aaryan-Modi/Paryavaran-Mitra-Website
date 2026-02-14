import React, { useState, useEffect } from 'react';
import './StatsSection.css';

const StatCard = ({ number, label, duration }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = parseInt(number.substring(0, number.length - 1)); // Remove the '+' or other suffix
        if (start === end) return;

        let totalMilSecDur = parseInt(duration);
        let incrementTime = (totalMilSecDur / end) * 1000;

        let timer = setInterval(() => {
            start += 1;
            setCount(prev => {
                if (prev + 1 >= end) {
                    clearInterval(timer);
                    return end;
                }
                return prev + 1;
            });
            // Adjust increment for large numbers to finish in duration
            if (end > 1000) start += 50;
        }, incrementTime > 10 ? incrementTime : 10);

        // Better simple animation logic for larger numbers
        if (end > 100) {
            clearInterval(timer);
            const stepTime = Math.abs(Math.floor(duration / end));
            let current = 0;
            const step = Math.ceil(end / (duration / 10)); // approximate steps
            timer = setInterval(() => {
                current += step;
                if (current >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(current);
                }
            }, 10);
        }

        return () => clearInterval(timer);
    }, [number, duration]);

    // Use a simpler approach for animation
    useEffect(() => {
        let startTimestamp = null;
        const end = parseInt(number.replace(/\D/g, ''));
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }, [number, duration]);

    return (
        <div className="stat-card">
            <h3 className="stat-number">{count}+</h3>
            <p className="stat-label">{label}</p>
        </div>
    );
};

const StatsSection = () => {
    const stats = [
        { id: 1, number: '5000+', label: 'Lives Impacted', duration: 2000 },
        { id: 2, number: '12000+', label: 'Trees Planted', duration: 2500 },
        { id: 3, number: '250+', label: 'Volunteers', duration: 1500 },
        { id: 4, number: '50+', label: 'Projects Completed', duration: 1000 },
    ];

    return (
        <section className="stats-section">
            <div className="container stats-container">
                {stats.map((stat) => (
                    <StatCard
                        key={stat.id}
                        number={stat.number}
                        label={stat.label}
                        duration={stat.duration}
                    />
                ))}
            </div>
        </section>
    );
};

export default StatsSection;
