import React, { useState, useEffect, useRef } from 'react';
import './HeroSlider.css';

const HeroSlider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const slideInterval = useRef(null);
    const videoRef = useRef(null);

    const slides = [
        {
            id: 1,
            type: 'video',
            src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', // Reliable MDN sample
            content: 'Protecting Our Planet'
        },
        {
            id: 2,
            type: 'image',
            src: 'https://picsum.photos/id/11/1920/1080', // Forest/Tree placeholder
            content: 'Tree Plantation Drive'
        },
        {
            id: 3,
            type: 'image',
            src: 'https://picsum.photos/id/14/1920/1080', // Coastal/Water placeholder
            content: 'Clean Water Initiative'
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        if (isPlaying) {
            slideInterval.current = setInterval(nextSlide, 5000); // 5 seconds for better viewing
        } else {
            clearInterval(slideInterval.current);
        }
        return () => clearInterval(slideInterval.current);
    }, [isPlaying]);

    // Handle video play/pause when sliding or stopping
    useEffect(() => {
        if (videoRef.current) {
            // If the current slide is the video
            if (slides[currentSlide].type === 'video') {
                if (isPlaying) {
                    videoRef.current.play().catch(e => console.log("Autoplay prevented:", e));
                } else {
                    videoRef.current.pause();
                }
            } else {
                // If moved away from video, pause it
                videoRef.current.pause();
                videoRef.current.currentTime = 0;
            }
        }
    }, [currentSlide, isPlaying]);


    return (
        <div className="hero-slider">
            <div
                className="slider-wrapper"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
                {slides.map((slide) => (
                    <div
                        key={slide.id}
                        className="slide"
                    >
                        {slide.type === 'video' ? (
                            <video
                                ref={videoRef}
                                src={slide.src}
                                className="slide-media"
                                muted
                                loop
                                playsInline
                            />
                        ) : (
                            <img src={slide.src} alt={slide.content} className="slide-media" />
                        )}
                        <div className="slide-overlay">
                            <h2>{slide.content}</h2>
                        </div>
                    </div>
                ))}
            </div>

            <button className="slider-btn prev" onClick={prevSlide}>&#10094;</button>
            <button className="slider-btn next" onClick={nextSlide}>&#10095;</button>

            <div className="slider-controls">
                <div className="dots-container">
                    {slides.map((_, index) => (
                        <span
                            key={index}
                            className={`dot ${currentSlide === index ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(index)}
                        ></span>
                    ))}
                </div>
                <button className="play-pause-icon-btn" onClick={() => setIsPlaying(!isPlaying)} title={isPlaying ? "Stop" : "Play"}>
                    {isPlaying ? (
                        <span className="icon-pause">■</span>
                    ) : (
                        <span className="icon-play">▶</span>
                    )}
                </button>
            </div>
        </div>
    );
};

export default HeroSlider;
