import { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';

const REGISTER_URL = 'https://bootfete2k26.tech/register/bootfete-2k26-tB473StC';

const EventSlider = ({ events }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const containerRef = useRef(null);
    const slidesRef = useRef([]);

    const goToSlide = useCallback((index) => {
        if (isAnimating || index === currentIndex) return;
        if (index < 0 || index >= events.length) return;

        setIsAnimating(true);
        const direction = index > currentIndex ? 1 : -1;
        const currentSlide = slidesRef.current[currentIndex];
        const nextSlide = slidesRef.current[index];

        // Animate out current slide
        gsap.to(currentSlide, {
            y: direction * -100 + '%',
            opacity: 0,
            duration: 0.8,
            ease: 'power3.inOut'
        });

        // Prepare next slide
        gsap.set(nextSlide, {
            y: direction * 100 + '%',
            opacity: 0
        });

        // Animate in next slide
        gsap.to(nextSlide, {
            y: '0%',
            opacity: 1,
            duration: 0.8,
            ease: 'power3.inOut',
            onComplete: () => {
                setIsAnimating(false);
                setCurrentIndex(index);
            }
        });

        // Animate text elements
        const textElements = nextSlide.querySelectorAll('.event-slide__tag, .event-slide__title, .event-slide__original-name, .event-slide__description, .event-slide__cta');
        gsap.fromTo(textElements,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.1,
                delay: 0.4,
                ease: 'power2.out'
            }
        );
    }, [currentIndex, isAnimating, events.length]);

    useEffect(() => {
        // Initialize first slide
        if (slidesRef.current[0]) {
            gsap.set(slidesRef.current[0], { y: '0%', opacity: 1 });
            slidesRef.current.slice(1).forEach(slide => {
                if (slide) gsap.set(slide, { y: '100%', opacity: 0 });
            });
        }
    }, [events]);

    useEffect(() => {
        const handleWheel = (e) => {
            e.preventDefault();
            if (isAnimating) return;

            if (e.deltaY > 0) {
                // Scroll down - next slide
                if (currentIndex < events.length - 1) {
                    goToSlide(currentIndex + 1);
                }
            } else {
                // Scroll up - previous slide
                if (currentIndex > 0) {
                    goToSlide(currentIndex - 1);
                }
            }
        };

        const handleKeyDown = (e) => {
            if (isAnimating) return;

            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                if (currentIndex < events.length - 1) {
                    goToSlide(currentIndex + 1);
                }
            } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                if (currentIndex > 0) {
                    goToSlide(currentIndex - 1);
                }
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [currentIndex, isAnimating, events.length, goToSlide]);

    // Touch events for mobile
    const touchStartY = useRef(0);

    const handleTouchStart = (e) => {
        touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
        if (isAnimating) return;

        const touchEndY = e.changedTouches[0].clientY;
        const diff = touchStartY.current - touchEndY;

        if (Math.abs(diff) > 50) {
            if (diff > 0 && currentIndex < events.length - 1) {
                goToSlide(currentIndex + 1);
            } else if (diff < 0 && currentIndex > 0) {
                goToSlide(currentIndex - 1);
            }
        }
    };

    const handleRegisterClick = () => {
        window.location.href = REGISTER_URL;
    };

    if (!events || events.length === 0) {
        return (
            <div className="event-slider">
                <div className="event-slide">
                    <div className="event-slide__content">
                        <h2 className="event-slide__title">Loading Events...</h2>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div
                className="event-slider"
                ref={containerRef}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                {events.map((event, index) => (
                    <div
                        key={event._id || index}
                        ref={el => slidesRef.current[index] = el}
                        className="event-slide"
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            backgroundImage: event.backgroundImage ? `url(${event.backgroundImage})` : 'none',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    >
                        {/* Dark overlay for readability */}
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.9))'
                        }} />

                        <div className="event-slide__content">
                            <span className="event-slide__tag">Event {index + 1}</span>
                            <h1 className="event-slide__title">{event.themeName}</h1>
                            <p className="event-slide__original-name">{event.originalName}</p>
                            <p className="event-slide__description">{event.description}</p>
                            <div className="event-slide__cta">
                                <button
                                    className="btn btn-quantum btn-lg"
                                    onClick={handleRegisterClick}
                                >
                                    Register Now
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Dots */}
            <nav className="slider-nav" aria-label="Event navigation">
                {events.map((event, index) => (
                    <button
                        key={event._id || index}
                        className={`slider-nav__dot ${index === currentIndex ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to ${event.themeName}`}
                        aria-current={index === currentIndex ? 'true' : 'false'}
                    />
                ))}
            </nav>
        </>
    );
};

export default EventSlider;
