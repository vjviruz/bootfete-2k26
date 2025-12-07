import { Calendar, MapPin, Users, Zap, Code, Award, Sparkles, Brain } from 'lucide-react';

const REGISTER_URL = 'https://bootfete2k26.tech/register/bootfete-2k26-tB473StC';

const About = () => {
    const features = [
        {
            icon: <Zap size={40} />,
            title: 'Quantum Innovation',
            description: 'Experience cutting-edge events inspired by the principles of quantum computing and futuristic technology.'
        },
        {
            icon: <Code size={40} />,
            title: 'Technical Excellence',
            description: 'Showcase your coding prowess, debugging skills, and web design capabilities in our tech-focused competitions.'
        },
        {
            icon: <Brain size={40} />,
            title: 'Creative Challenges',
            description: 'From meme creation to paper presentations, unleash your creativity in diverse and exciting formats.'
        },
        {
            icon: <Award size={40} />,
            title: 'Recognition & Prizes',
            description: 'Compete for exciting prizes and gain recognition among peers and industry professionals.'
        }
    ];

    const events = [
        { name: 'AdXpress', original: 'AdZap', type: 'Creative' },
        { name: 'ErrorFlux', original: 'Debugging', type: 'Technical' },
        { name: 'EntangleX', original: 'Connections', type: 'Puzzle' },
        { name: 'Q-Interface', original: 'Web Design', type: 'Design' },
        { name: 'Quanta Talks', original: 'Paper Presentation', type: 'Academic' },
        { name: 'WaveX', original: 'Quiz', type: 'Knowledge' },
        { name: 'Quanta Paradox', original: 'Meme Creation', type: 'Fun' },
        { name: 'Heisenberg', original: 'IT Manager', type: 'Strategy' }
    ];

    const handleRegisterClick = () => {
        window.location.href = REGISTER_URL;
    };

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <h1 className="about-hero__title animate-fade-in-up">
                    Welcome to BootFete 2K26
                </h1>
                <p className="about-hero__subtitle animate-fade-in-up delay-200">
                    Step into the quantum realm of innovation and creativity. BootFete 2K26 brings you
                    an unprecedented fusion of technology, art, and competition - all themed around the
                    revolutionary world of Quantum Computing.
                </p>
                <button
                    className="btn btn-filled btn-lg animate-fade-in-up delay-400"
                    onClick={handleRegisterClick}
                >
                    <Sparkles size={20} />
                    Register Now
                </button>
            </section>

            {/* Event Details */}
            <section className="about-section">
                <div className="container">
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: 'var(--space-12)',
                        flexWrap: 'wrap',
                        marginBottom: 'var(--space-16)'
                    }}>
                        <div className="card" style={{ textAlign: 'center', minWidth: '200px' }}>
                            <Calendar size={32} color="var(--accent-primary)" style={{ marginBottom: 'var(--space-3)' }} />
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 'var(--space-2)' }}>Date</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>06 - JAN - 2026</p>
                        </div>
                        <div className="card" style={{ textAlign: 'center', minWidth: '200px' }}>
                            <MapPin size={32} color="var(--accent-primary)" style={{ marginBottom: 'var(--space-3)' }} />
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 'var(--space-2)' }}>Venue</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>BISHOP HEBER COLLEGE</p>
                        </div>
                        <div className="card" style={{ textAlign: 'center', minWidth: '200px' }}>
                            <Users size={32} color="var(--accent-primary)" style={{ marginBottom: 'var(--space-3)' }} />
                            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 'var(--space-2)' }}>Events</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>8 Exciting Competitions</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="about-section" style={{ background: 'var(--bg-secondary)' }}>
                <h2 className="about-section__title">Why BootFete?</h2>
                <div className="about-grid">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="about-card animate-fade-in-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="about-card__icon">{feature.icon}</div>
                            <h3 className="about-card__title">{feature.title}</h3>
                            <p className="about-card__text">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="about-section" style={{
                textAlign: 'center',
                background: 'var(--gradient-radial), var(--bg-primary)'
            }}>
                <h2 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                    marginBottom: 'var(--space-4)',
                    color: 'var(--text-primary)'
                }}>
                    Ready to Enter the Quantum Realm?
                </h2>
                <p style={{
                    color: 'var(--text-secondary)',
                    marginBottom: 'var(--space-8)',
                    maxWidth: '500px',
                    margin: '0 auto var(--space-8)'
                }}>
                    Register now and be part of the most innovative tech fest of 2026!
                </p>
                <button
                    className="btn btn-quantum btn-lg"
                    onClick={handleRegisterClick}
                >
                    Register for BootFete 2K26
                </button>
            </section>

            {/* Footer */}
            <footer style={{
                padding: 'var(--space-8)',
                textAlign: 'center',
                borderTop: '1px solid rgba(168, 85, 247, 0.2)'
            }}>
                <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>
                    © 2026 BootFete. All rights reserved. | Powered by Quantum Innovation
                </p>
            </footer>
        </div>
    );
};

export default About;
