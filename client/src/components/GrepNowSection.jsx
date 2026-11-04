import React from 'react';
import './GrepNowSection.css';
import { FaAndroid, FaStar, FaChartLine } from 'react-icons/fa';

const GrepNowSection = () => {
    return (
        <section id="grepnow" className="section grepnow-featured" aria-labelledby="grepnow-title">
            <div className="grep-business-section">
                <div className="grep-bg-layer"></div>

                <div className="grep-content-wrapper">
                    <div className="grep-info-side">
                        <div className="grep-badge">FEATURED APP</div>
                        <h2 id="grepnow-title" className="grep-brand-title">gREP</h2>
                        <p className="grep-tagline">Vocabulary Demystified.</p>

                        <div className="grep-main-description">
                            gREP is a full-scale educational ecosystem engineered to fix the fragmented nature of language learning.
                            By combining a proprietary <b>Spaced Repetition Algorithm</b> with a minimalist, gesture-driven
                            Android interface, I've created a platform that treats vocabulary as a scientific pursuit.
                        </div>

                        <div className="grep-stats-grid">
                            <div className="stat-card">
                                <FaStar className="s-icon purple" aria-hidden="true" />
                                <div className="stat-val">4.8</div>
                                <div className="stat-label">User Rating</div>
                            </div>
                            <div className="stat-card">
                                <FaChartLine className="s-icon blue" aria-hidden="true" />
                                <div className="stat-val">150+</div>
                                <div className="stat-label">Word Mastery Decks</div>
                            </div>
                            <div className="stat-card">
                                <FaAndroid className="s-icon green" aria-hidden="true" />
                                <div className="stat-val">Active</div>
                                <div className="stat-label">On Play Store</div>
                            </div>
                        </div>

                        <div className="grep-actions">
                            <a href="https://grepnow.in/" target="_blank" rel="noopener noreferrer" className="grep-btn-primary" aria-label="Visit grepnow.in official website">
                                VISIT GREPNOW.IN
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GrepNowSection;
