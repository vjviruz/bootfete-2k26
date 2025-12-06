import { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { X, Users, Calendar, MapPin } from 'lucide-react';

const REGISTER_URL = 'http://localhost:5000/register/bootfete-2k26-tB473StC';

const defaultEvents = [
    {
        _id: '1',
        originalName: 'AdZap',
        themeName: 'AdXpress',
        description: 'Unleash your creativity and craft compelling advertisements that capture attention. Merge quantum-speed thinking with marketing brilliance.',
        backgroundImage: '/assets/events/adxpress.png',
        teamSize: '3-7',
        date: '06-Jan-2026',
        venue: 'Main Auditorium',
        fullDescription: 'Step into the quantum realm of advertising where creativity meets innovation. AdXpress challenges you to create compelling advertisements that transcend traditional marketing. Harness the power of quantum-speed thinking to craft ads that not only capture attention but leave a lasting impression. Whether it\'s print, digital, or video, your creative prowess will be tested to its limits.',
        rules: [
            'One team per department',
            '2 Members per team',
            'Questions will be based on technical & space related topics',
            'Prelims will be conducted as Quiz'
        ]
    },
    {
        _id: '2',
        originalName: 'Debugging',
        themeName: 'ErrorFlux',
        description: 'Navigate through the quantum realm of code to hunt and eliminate bugs. Your debugging skills will be pushed to the superposition!',
        backgroundImage: '/assets/events/errorflux.png',
        teamSize: '1-2',
        date: '06-Jan-2026',
        venue: 'Computer Lab',
        fullDescription: 'Enter the ErrorFlux dimension where bugs exist in quantum superposition - they are both there and not there until you observe them. This debugging challenge will test your ability to navigate through complex code structures, identify elusive errors, and restore order to chaotic systems. Your analytical skills and coding expertise will determine whether you can collapse the wavefunction of bugs into non-existence.',
        rules: [
            'One team per department',
            '2 members per team',
            'Prelims will be conducted'
        ]
    },
    {
        _id: '3',
        originalName: 'Connections',
        themeName: 'EntangleX',
        description: 'Experience the thrill of quantum entanglement as you connect dots, ideas, and concepts in ways never imagined before.',
        backgroundImage: '/assets/events/entanglex.png',
        teamSize: '1-2',
        date: '06-Jan-2026',
        venue: 'Seminar Hall',
        fullDescription: 'Like particles in quantum entanglement, ideas are mysteriously connected across the vast expanse of knowledge. EntangleX challenges your ability to identify these hidden connections between seemingly unrelated concepts. Navigate through visual clues, word associations, and lateral thinking puzzles to unveil the quantum threads that bind disparate ideas together.',
        rules: [
            'One team per department',
            '2 members per team',
            'Prelims will be conducted'
        ]
    },
    {
        _id: '4',
        originalName: 'Web Design',
        themeName: 'Q-Web',
        description: 'Design futuristic quantum-inspired user interfaces that push the boundaries of web aesthetics and user experience.',
        backgroundImage: '/assets/events/qweb.png',
        teamSize: '1-2',
        date: '06-Jan-2026',
        venue: 'Design Studio',
        fullDescription: 'Q-Web invites you to architect the future of web design. Create interfaces that exist in a superposition of beauty and functionality. Your designs should embody quantum principles - elegant, efficient, and existing in multiple states of user engagement. Show us how quantum aesthetics can revolutionize the digital landscape.',
        rules: [
            'One team per department',
            '2 Members per team',
            'Prelims task will be based on any front end technologies',
            'Design should be done using VSCode in final round'
        ]
    },
    {
        _id: '5',
        originalName: 'Paper Presentation',
        themeName: 'Quanta Talks',
        description: 'Present your groundbreaking ideas and research. Let your voice resonate across the quantum spectrum of knowledge.',
        backgroundImage: '/assets/events/quantatalks.png',
        teamSize: '1-2',
        date: '06-Jan-2026',
        venue: 'Conference Hall',
        fullDescription: 'Quanta Talks is the platform where brilliant minds converge to share their research and insights. Present your innovative ideas on cutting-edge technology topics and let your knowledge waves propagate across the audience. This is your opportunity to make an impact on the quantum frontier of academic discourse.',
        rules: [
            'One team per department',
            '2 members per team',
            'Paper should be in IEEE format',
            'Presentation time: 10 minutes (7 min presentation + 3 min Q&A)',
            'Topics will be available in the registration page',
            'Soft copy to be sent to bootfete2k26.mca@gmail.com',
            'Submit soft copy before 04-Jan-2026',
            'Selected papers will be intimated'
        ]
    },
    {
        _id: '6',
        originalName: 'Quiz',
        themeName: 'WaveX',
        description: 'Ride the probability wave of knowledge! Test your understanding across multiple domains in this quantum quiz challenge.',
        backgroundImage: '/assets/events/wavex.png',
        teamSize: '1-2',
        date: '06-Jan-2026',
        venue: 'Quiz Arena',
        fullDescription: 'WaveX is not your ordinary quiz - it\'s a quantum leap through the probability waves of knowledge. Questions will collapse from superposition into reality, testing your expertise across technology, science, current affairs, and beyond. Ride the wave of uncertainty and prove that your knowledge exists in the highest probability state.',
        rules: [
            'One team per department',
            'Topic will be given on the spot',
            'Prelims will be conducted'
        ]
    },
    {
        _id: '7',
        originalName: 'Meme Creation',
        themeName: 'Quanta Paradox',
        description: 'Where humor meets quantum mechanics. Create memes that exist in superposition - simultaneously hilarious and thought-provoking!',
        backgroundImage: '/assets/events/quantaparadox.png',
        teamSize: '1-2',
        date: '06-Jan-2026',
        venue: 'Creative Lab',
        fullDescription: 'Welcome to Quanta Paradox, where Schrödinger\'s cat meets internet culture! Create memes that exist in quantum superposition - they are simultaneously the funniest thing ever and a deep philosophical statement. Your creativity will determine whether the meme collapses into viral fame or remains in the void of obscurity. Let humor and quantum mechanics collide!',
        rules: []
    },
    {
        _id: '8',
        originalName: 'IT Manager',
        themeName: 'Heisenberg',
        description: 'Apply the uncertainty principle to management! Navigate complex scenarios where precision meets probability.',
        backgroundImage: '/assets/events/heisenberg.png',
        teamSize: '1',
        date: '06-Jan-2026',
        venue: 'Executive Room',
        fullDescription: 'Named after the legendary Heisenberg, this event embodies the uncertainty principle of IT management. You cannot simultaneously know every detail and manage efficiently - you must make strategic decisions under uncertainty. Face real-world scenarios, demonstrate leadership, and prove that you can navigate the quantum uncertainties of technology management.',
        rules: [
            'One team per department',
            'Hard copy of resume should be submitted on the day of the event',
            'Prelims will be conducted'
        ]
    }
];

const Events = () => {
    const [events, setEvents] = useState(defaultEvents);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const containerRef = useRef(null);
    const slidesRef = useRef([]);
    const modalRef = useRef(null);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/events');
                if (response.ok) {
                    const data = await response.json();
                    if (data.length > 0) {
                        // Merge fetched data with default data to keep rules/descriptions
                        // Use originalName for matching as it's consistent between server and client
                        const mergedEvents = defaultEvents.map(defaultEvent => {
                            const fetchedEvent = data.find(e => e.originalName === defaultEvent.originalName);
                            return fetchedEvent ? { ...defaultEvent, ...fetchedEvent } : defaultEvent;
                        });
                        setEvents(mergedEvents);
                    }
                }
            } catch (error) {
                console.log('Using default events data');
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const goToSlide = useCallback((index) => {
        if (isAnimating || index === currentIndex) return;
        if (index < 0 || index >= events.length) return;

        setIsAnimating(true);
        const direction = index > currentIndex ? 1 : -1;
        const currentSlide = slidesRef.current[currentIndex];
        const nextSlide = slidesRef.current[index];

        gsap.to(currentSlide, {
            y: direction * -100 + '%',
            opacity: 0,
            duration: 0.8,
            ease: 'power3.inOut'
        });

        gsap.set(nextSlide, {
            y: direction * 100 + '%',
            opacity: 0
        });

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
        if (slidesRef.current[0]) {
            gsap.set(slidesRef.current[0], { y: '0%', opacity: 1 });
            slidesRef.current.slice(1).forEach(slide => {
                if (slide) gsap.set(slide, { y: '100%', opacity: 0 });
            });
        }
    }, [events, loading]);

    useEffect(() => {
        const handleWheel = (e) => {
            if (showModal) return;
            e.preventDefault();
            if (isAnimating) return;

            if (e.deltaY > 0) {
                if (currentIndex < events.length - 1) {
                    goToSlide(currentIndex + 1);
                }
            } else {
                if (currentIndex > 0) {
                    goToSlide(currentIndex - 1);
                }
            }
        };

        const handleKeyDown = (e) => {
            if (showModal) {
                if (e.key === 'Escape') {
                    setShowModal(false);
                }
                return;
            }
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
    }, [currentIndex, isAnimating, events.length, goToSlide, showModal]);

    const touchStartY = useRef(0);

    const handleTouchStart = (e) => {
        touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
        if (isAnimating || showModal) return;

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

    const handleEventDetails = (event) => {
        setSelectedEvent(event);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedEvent(null);
    };

    // Animate modal
    useEffect(() => {
        if (showModal && modalRef.current) {
            gsap.fromTo(modalRef.current,
                { opacity: 0, scale: 0.9, y: 50 },
                { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'back.out(1.2)' }
            );
        }
    }, [showModal]);

    if (loading) {
        return (
            <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
                <div className="animate-pulse text-accent" style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                    Loading Quantum Events...
                </div>
            </div>
        );
    }

    return (
        <div className="page">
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
                                    onClick={() => handleEventDetails(event)}
                                >
                                    Event Details
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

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

            {/* Event Details Modal */}
            {showModal && selectedEvent && (
                <div className="event-modal-overlay" onClick={closeModal}>
                    <div
                        className="event-modal"
                        ref={modalRef}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button className="event-modal__close" onClick={closeModal}>
                            <X size={24} />
                        </button>

                        <div className="event-modal__header">
                            <span className="event-modal__type">● LIVE EVENT</span>
                            <h2 className="event-modal__title">{selectedEvent.themeName}</h2>
                            <p className="event-modal__subtitle">{selectedEvent.originalName}</p>
                        </div>

                        <div className="event-modal__info-grid">
                            <div className="event-modal__info-item">
                                <Users size={18} />
                                <span className="event-modal__info-label">Team Size</span>
                                <span className="event-modal__info-value">{selectedEvent.teamSize}</span>
                            </div>
                            <div className="event-modal__info-item">
                                <MapPin size={18} />
                                <span className="event-modal__info-label">Venue</span>
                                <span className="event-modal__info-value">{selectedEvent.venue}</span>
                            </div>
                            <div className="event-modal__info-item">
                                <Calendar size={18} />
                                <span className="event-modal__info-label">Date</span>
                                <span className="event-modal__info-value">{selectedEvent.date}</span>
                            </div>
                        </div>

                        <div className="event-modal__section">
                            <h3 className="event-modal__section-title">Event Description</h3>
                            <p className="event-modal__description">{selectedEvent.fullDescription}</p>
                        </div>

                        {selectedEvent.rules && selectedEvent.rules.length > 0 && (
                            <div className="event-modal__section">
                                <h3 className="event-modal__section-title">Rules & Regulations</h3>
                                <ul className="event-modal__rules">
                                    {selectedEvent.rules.map((rule, i) => (
                                        <li key={i}>{rule}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="event-modal__footer">
                            <button
                                className="btn btn-quantum btn-lg"
                                onClick={() => window.location.href = REGISTER_URL}
                            >
                                Register Now
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Events;

