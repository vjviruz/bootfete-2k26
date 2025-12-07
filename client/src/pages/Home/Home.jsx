import { useRef, useEffect, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Calendar, MapPin, Phone, User, ArrowRight, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const REGISTER_URL = 'https://bootfete2k26.tech/register/bootfete-2k26-tB473StC';

const events = [
    { id: 1, themeName: 'AdXpress', originalName: 'AdZap', description: 'Create compelling advertisements that capture attention', type: 'Creative' },
    { id: 2, themeName: 'ErrorFlux', originalName: 'Debugging', description: 'Hunt bugs in quantum-level code challenges', type: 'Technical' },
    { id: 3, themeName: 'EntangleX', originalName: 'Connections', description: 'Connect the dots in quantum entanglement puzzles', type: 'Puzzle' },
    { id: 4, themeName: 'Q-Web', originalName: 'Web Design', description: 'Design futuristic quantum-inspired interfaces', type: 'Design' },
    { id: 5, themeName: 'Quanta Talks', originalName: 'Paper Presentation', description: 'Present your groundbreaking research', type: 'Academic' },
    { id: 6, themeName: 'WaveX', originalName: 'Quiz', description: 'Ride the probability wave of knowledge', type: 'Knowledge' },
    { id: 7, themeName: 'Quanta Paradox', originalName: 'Meme Creation', description: 'Where humor meets quantum mechanics', type: 'Fun' },
    { id: 8, themeName: 'Heisenberg', originalName: 'IT Manager', description: 'Manage with the uncertainty principle', type: 'Strategy' }
];

const registerSteps = [
    { step: 1, title: 'Browse Events', description: 'Browse through the events listed on this page or on the Events section.' },
    { step: 2, title: 'Read Guidelines', description: 'Read all event rules and guidelines carefully.' },
    { step: 3, title: 'Enter College', description: 'Enter the name of the college you are currently studying in.' },
    { step: 4, title: 'Team Leader Details', description: 'Fill in the participant details — Name, Register Number, and Phone Number.' },
    { step: 5, title: 'Team Members', description: 'Provide details of the remaining team members (for team events).' },
    { step: 6, title: 'On-Spot Payment', description: 'Make ₹150/- On-Spot Payment at the registration desk.' },
    { step: 7, title: 'Bring Documents', description: 'Bring College ID Card and Bonafide Certificate for verification.' },
    { step: 8, title: 'Submit & Report', description: 'Click Submit and report to the registration desk on the event day.' }
];

const Home = () => {
    const aboutRef = useRef(null);
    const eventsRef = useRef(null);

    // Hero animation refs
    const heroRef = useRef(null);
    const heroContentRef = useRef(null);
    const heroTitleRef = useRef(null);
    const heroThemeRef = useRef(null);
    const heroDateRef = useRef(null);
    const heroCtaRef = useRef(null);
    const heroScrollRef = useRef(null);
    const orb1Ref = useRef(null);
    const orb2Ref = useRef(null);
    const orb3Ref = useRef(null);

    // Entry animation on page load
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Create master timeline for hero entrance
            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' }
            });

            // Initial state - hide everything
            gsap.set([heroTitleRef.current, heroThemeRef.current, heroDateRef.current, heroScrollRef.current], {
                opacity: 0,
                y: 40
            });

            // Set CTA container and its buttons
            gsap.set(heroCtaRef.current, {
                opacity: 0,
                y: 40
            });

            gsap.set([orb1Ref.current, orb2Ref.current, orb3Ref.current], {
                opacity: 0,
                scale: 0.5
            });

            // 1. Fade in background orbs with stagger
            tl.to([orb1Ref.current, orb2Ref.current, orb3Ref.current], {
                opacity: 0.6,
                scale: 1,
                duration: 1.5,
                stagger: 0.2,
                ease: 'power2.out'
            })

                // 2. Title pops in with scale effect (0.8 → 1.0)
                .fromTo(heroTitleRef.current,
                    {
                        opacity: 0,
                        scale: 0.8,
                        y: 30,
                        filter: 'blur(10px)'
                    },
                    {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        filter: 'blur(0px)',
                        duration: 1.2,
                        ease: 'back.out(1.2)'
                    },
                    '-=1'
                )

                // 3. Theme name with neon glow
                .fromTo(heroThemeRef.current,
                    {
                        opacity: 0,
                        scale: 0.9,
                        y: 20
                    },
                    {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out'
                    },
                    '-=0.6'
                )

                // 4. Date fades in
                .to(heroDateRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8
                }, '-=0.4')

                // 5. CTA buttons container slides up
                .to(heroCtaRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'back.out(1.4)'
                }, '-=0.3')

                // 6. Scroll indicator appears last
                .to(heroScrollRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.6
                }, '-=0.2');

            // Parallax effect for orbs on scroll
            gsap.to(orb1Ref.current, {
                y: -150,
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1
                }
            });

            gsap.to(orb2Ref.current, {
                y: -100,
                x: 50,
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1.5
                }
            });

            gsap.to(orb3Ref.current, {
                y: -200,
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 2
                }
            });

        }, heroRef);

        return () => ctx.revert();
    }, []);

    // Enhanced scroll animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Section reveal animations with smooth slide up
            const sections = document.querySelectorAll('.content-section');

            sections.forEach((section) => {
                // Section header animation
                const header = section.querySelector('.section-header');
                if (header) {
                    gsap.fromTo(header,
                        {
                            y: 80,
                            opacity: 0,
                            scale: 0.95
                        },
                        {
                            y: 0,
                            opacity: 1,
                            scale: 1,
                            duration: 1,
                            ease: 'power3.out',
                            scrollTrigger: {
                                trigger: section,
                                start: 'top 80%',
                                toggleActions: 'play none none reverse'
                            }
                        }
                    );
                }

                // Content blocks with stagger
                const contents = section.querySelectorAll('.animate-on-scroll');
                contents.forEach((content, index) => {
                    gsap.fromTo(content,
                        {
                            y: 60,
                            opacity: 0
                        },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.8,
                            delay: index * 0.1,
                            ease: 'power3.out',
                            scrollTrigger: {
                                trigger: content,
                                start: 'top 85%',
                                toggleActions: 'play none none reverse'
                            }
                        }
                    );
                });
            });

            // Event cards with individual stagger
            const eventCards = document.querySelectorAll('.event-card');
            eventCards.forEach((card, index) => {
                gsap.fromTo(card,
                    {
                        y: 50,
                        opacity: 0,
                        scale: 0.95
                    },
                    {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 0.6,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 90%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                );
            });

            // Timeline items stagger
            const timelineItems = document.querySelectorAll('.timeline-item');
            timelineItems.forEach((item, index) => {
                gsap.fromTo(item,
                    {
                        x: -30,
                        opacity: 0
                    },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 0.6,
                        delay: index * 0.08,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: item,
                            start: 'top 90%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                );
            });

            // Stat cards with pop effect
            const statCards = document.querySelectorAll('.stat-card');
            statCards.forEach((card, index) => {
                gsap.fromTo(card,
                    {
                        y: 40,
                        opacity: 0,
                        scale: 0.8
                    },
                    {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 0.6,
                        delay: index * 0.15,
                        ease: 'back.out(1.4)',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 90%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                );
            });

            // Contact cards
            const contactCards = document.querySelectorAll('.contact-card');
            contactCards.forEach((card, index) => {
                gsap.fromTo(card,
                    {
                        y: 50,
                        opacity: 0,
                        rotateY: -10
                    },
                    {
                        y: 0,
                        opacity: 1,
                        rotateY: 0,
                        duration: 0.8,
                        delay: index * 0.2,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 90%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                );
            });

        });

        return () => {
            ctx.revert();
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    const scrollToSection = (ref) => {
        ref.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleRegister = () => {
        window.location.href = REGISTER_URL;
    };

    return (
        <div className="home-page">
            {/* HERO SECTION */}
            <section ref={heroRef} className="hero-section">
                <div className="hero__bg-effects">
                    <div ref={orb1Ref} className="hero__gradient-orb hero__gradient-orb--1 neon-ambient"></div>
                    <div ref={orb2Ref} className="hero__gradient-orb hero__gradient-orb--2 neon-ambient"></div>
                    <div ref={orb3Ref} className="hero__gradient-orb hero__gradient-orb--3 neon-ambient"></div>
                </div>

                <div ref={heroContentRef} className="hero__content">
                    <h1 ref={heroTitleRef} className="hero__title">BOOTFETE 2K26</h1>

                    <div ref={heroThemeRef} className="hero__theme">

                        <h2 className="hero__theme-name">QUANTEK</h2>
                    </div>

                    <p ref={heroDateRef} className="hero__date">
                        <Calendar size={20} />
                        Coming <span className="highlight">JAN 06, 2026</span>
                    </p>

                    <div ref={heroCtaRef} className="hero__cta">
                        <button className="btn btn-quantum btn-lg" onClick={handleRegister}>
                            Register Now
                            <ArrowRight size={20} />
                        </button>
                        <button className="btn btn-ghost btn-lg" onClick={() => scrollToSection(eventsRef)}>
                            Explore Events
                        </button>
                    </div>
                </div>

                <button ref={heroScrollRef} className="hero__scroll" onClick={() => scrollToSection(aboutRef)}>
                    <span>Scroll to explore</span>
                    <ChevronDown className="bounce" size={24} />
                </button>
            </section>

            {/* ABOUT SECTION */}
            <section ref={aboutRef} className="content-section about-section-home">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">About Us</span>
                        <h2 className="section-title">What is BootFete?</h2>
                    </div>

                    <div className="about-content animate-on-scroll">
                        <p className="about-text">
                            <strong>Bootfete</strong> is a Technical fest, held annually by the <span className="highlight">Department of Computer Application</span> at <strong>BISHOP HEBER COLLEGE</strong> (Bharathidasan University), Trichy. Organised by students of PG - MCA (Master of Computer Applications).
                        </p>
                        <p className="about-text">
                            We invite colleges from all over Tamil Nadu, with enthusiastic participation from those who join us for this gathering of minds.
                        </p>
                    </div>

                    <div className="about-stats">
                        <div className="stat-card">
                            <div className="stat-number">8</div>
                            <div className="stat-label">Events</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">₹150</div>
                            <div className="stat-label">Entry Fee</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">1</div>
                            <div className="stat-label">Day</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* QUANTEK SECTION */}
            <section className="content-section quantek-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Theme 2K26</span>
                        <h2 className="section-title quantek-title">QUANTEK</h2>
                    </div>

                    <div className="quantek-content animate-on-scroll">
                        <p className="quantek-text">
                            In the shimmering core of the <span className="highlight">Quantum Grid</span>, where computation dances between dimensions and reality flickers in waves of possibility, <strong>Quantek</strong> transforms this year's symposium into a living quantum odyssey.
                        </p>
                        <p className="quantek-text">
                            This theme emerges at the crossroads of science, innovation, and imagination—a realm where <span className="highlight">qubits shape logic</span>, entanglement fuels discovery, and thinkers dare to challenge the classical limits of technology.
                        </p>
                    </div>

                    <div className="quantek-visual animate-on-scroll">
                        <div className="quantum-orbit">
                            <div className="quantum-core"></div>
                            <div className="quantum-ring quantum-ring--1"></div>
                            <div className="quantum-ring quantum-ring--2"></div>
                            <div className="quantum-ring quantum-ring--3"></div>
                            <div className="quantum-particle quantum-particle--1"></div>
                            <div className="quantum-particle quantum-particle--2"></div>
                            <div className="quantum-particle quantum-particle--3"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* EVENTS SECTION */}
            <section ref={eventsRef} className="content-section events-section-home">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Competitions</span>
                        <h2 className="section-title">Events</h2>
                    </div>

                    <div className="events-grid">
                        {events.map((event) => (
                            <div
                                key={event.id}
                                className="event-card"
                            >
                                <div className="event-card__number">{String(event.id).padStart(2, '0')}</div>
                                <div className="event-card__content">
                                    <h3 className="event-card__title">{event.themeName}</h3>
                                    <p className="event-card__original">{event.originalName}</p>
                                    <p className="event-card__desc">{event.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* REGISTER SECTION */}
            <section className="content-section register-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Step by Step</span>
                        <h2 className="section-title">How to Register</h2>
                    </div>

                    <div className="register-timeline">
                        {registerSteps.map((item) => (
                            <div key={item.step} className="timeline-item">
                                <div className="timeline-number">{item.step}</div>
                                <div className="timeline-content">
                                    <h4 className="timeline-title">{item.title}</h4>
                                    <p className="timeline-desc">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="register-cta animate-on-scroll">
                        <button className="btn btn-filled btn-lg" onClick={handleRegister}>
                            <CheckCircle size={20} />
                            Start Registration
                        </button>
                    </div>
                </div>
            </section>

            {/* CONTACT SECTION */}
            <section className="content-section contact-section-home">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Get in Touch</span>
                        <h2 className="section-title">Contact Us</h2>
                    </div>

                    <div className="contact-grid">
                        <div className="contact-card">
                            <div className="contact-card__icon">
                                <User size={28} />
                            </div>
                            <h4 className="contact-card__name">Vijay Babu S</h4>
                            <p className="contact-card__role">Secretary</p>
                            <a href="tel:9025804026" className="contact-card__phone">
                                <Phone size={16} />
                                9025804026
                            </a>
                        </div>

                        <div className="contact-card">
                            <div className="contact-card__icon">
                                <User size={28} />
                            </div>
                            <h4 className="contact-card__name">Azzim AJ</h4>
                            <p className="contact-card__role">System Admin</p>
                            <a href="tel:9003410869" className="contact-card__phone">
                                <Phone size={16} />
                                9003410869
                            </a>
                        </div>
                    </div>

                    <div className="venue-info animate-on-scroll">
                        <MapPin size={20} />
                        <p>Bishop Heber College (Autonomous), Tiruchirappalli, Tamilnadu, India</p>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="site-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <span className="footer-logo">BOOTFETE 2K26</span>
                            <span className="footer-tagline">QUANTEK - Where Quantum Meets Innovation</span>
                        </div>
                        <div className="footer-credits">
                            <p>Developed by <strong>Azzim AJ</strong> & <strong>Vijay S</strong></p>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>© 2026 Department of Computer Application, Bishop Heber College.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;

