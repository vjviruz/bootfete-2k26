import { useState, useEffect } from 'react';
import './IntroAnimation.css';

const IntroAnimation = ({ onComplete }) => {
    const [phase, setPhase] = useState('glitch'); // glitch -> shutter -> done
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        // Phase 1: Glitch text for 2s
        const glitchTimer = setTimeout(() => {
            setPhase('shutter');
        }, 2000);

        // Phase 2: Shutter opens for 1.2s, then done
        const shutterTimer = setTimeout(() => {
            setPhase('done');
        }, 3200);

        // Complete and unmount
        const completeTimer = setTimeout(() => {
            setIsComplete(true);
            onComplete?.();
        }, 3500);

        return () => {
            clearTimeout(glitchTimer);
            clearTimeout(shutterTimer);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    if (isComplete) return null;

    return (
        <div className={`intro-overlay ${phase === 'done' ? 'intro-hidden' : ''}`}>
            {/* Glitch Text */}
            <div className={`intro-text ${phase !== 'glitch' ? 'intro-text--hide' : ''}`}>
                <h1 className="glitch-text" data-text="BOOTFETE">
                    BOOTFETE
                </h1>
                <div className="glitch-scanlines"></div>
            </div>

            {/* Shutter Panels */}
            <div className={`shutter-container ${phase === 'shutter' || phase === 'done' ? 'shutter--open' : ''}`}>
                <div className="shutter-panel shutter-panel--top"></div>
                <div className="shutter-panel shutter-panel--bottom"></div>
            </div>

            {/* Particle effects */}
            <div className="intro-particles">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="intro-particle"
                        style={{
                            '--delay': `${Math.random() * 2}s`,
                            '--x': `${Math.random() * 100}%`,
                            '--duration': `${1 + Math.random() * 2}s`
                        }}
                    ></div>
                ))}
            </div>
        </div>
    );
};

export default IntroAnimation;
