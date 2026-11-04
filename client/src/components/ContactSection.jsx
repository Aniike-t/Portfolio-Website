import React, { useState } from 'react';
import { FaPaperPlane, FaEnvelope, FaPhoneAlt, FaBriefcase, FaCode, FaRocket } from 'react-icons/fa';
import './ContactSection.css';

const API_URL = import.meta.env.VITE_API_URL || '';

const ContactSection = () => {
    const [status, setStatus] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus('Warping through the network...');

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);

        try {
            const response = await fetch(`${API_URL}/user_contactus`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await response.json();

            if (response.ok) {
                setStatus('Message received! I will get back to you soon.');
                e.target.reset();
            } else {
                throw new Error(result.error || 'The transmission was lost.');
            }
        } catch (err) {
            setStatus(`Failed to send: ${err.message}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="contact-v2-container fade-in">
            <div className="contact-v2-grid">
                <div className="contact-v2-info">
                    <div className="contact-badge">
                        <span className="pulse-dot" aria-hidden="true"></span>
                        OPEN FOR OPPORTUNITIES
                    </div>
                    <h2 className="contact-v2-title">
                        Let's start your next <span className="gradient-text">Big Thing.</span>
                    </h2>
                    <p className="contact-v2-description">
                        Whether you have a specific project in mind, want to hire me for a role,
                        or just want to talk tech – I'm just a message away.
                    </p>

                    <div className="availability-grid">
                        <div className="avail-item">
                            <FaCode aria-hidden="true" /> <span>Freelance</span>
                        </div>
                        <div className="avail-item">
                            <FaRocket aria-hidden="true" /> <span>Collaboration</span>
                        </div>
                        <div className="avail-item">
                            <FaBriefcase aria-hidden="true" /> <span>Full-Time Hire</span>
                        </div>
                    </div>

                    <div className="contact-cards">
                        <a href="mailto:aniketvm1104@gmail.com" className="c-card" aria-label="Send email to aniketvm1104@gmail.com">
                            <div className="c-icon-box" aria-hidden="true"><FaEnvelope aria-hidden="true" /></div>
                            <div className="c-info">
                                <span>Email</span>
                                <strong>aniketvm1104@gmail.com</strong>
                            </div>
                        </a>
                        <a href="tel:+917738185520" className="c-card" aria-label="Call +91 7738185520">
                            <div className="c-icon-box" aria-hidden="true"><FaPhoneAlt aria-hidden="true" /></div>
                            <div className="c-info">
                                <span>Mobile</span>
                                <strong>+91 7738185520</strong>
                            </div>
                        </a>
                    </div>
                </div>

                <div className="contact-form-glass">
                    {isSubmitting && (
                        <div className="contact-loading-overlay">
                            <div className="contact-loader" aria-label="Sending your message"></div>
                            <p className="contact-loading-text">Sending your message…</p>
                        </div>
                    )}
                    <form 
                        className="contact-v2-form" 
                        onSubmit={handleSubmit} 
                        aria-label="Contact Aniket Mahajan"
                        toolname="send_contact_message"
                        tooldescription="Send a contact inquiry, collaboration message, or hiring opportunity to Aniket Mahajan"
                    >
                        <div className="form-row">
                            <div className="input-group">
                                <label htmlFor="contact-name">Name <span className="required-star">*</span></label>
                                <input 
                                    type="text" 
                                    id="contact-name" 
                                    name="name" 
                                    placeholder="John Doe" 
                                    required 
                                    toolparamdescription="Full name of the sender or recruiter"
                                />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="input-group">
                                <label htmlFor="contact-email">Email Address <span className="required-star">*</span></label>
                                <input 
                                    type="email" 
                                    id="contact-email" 
                                    name="email" 
                                    placeholder="john@example.com" 
                                    required 
                                    toolparamdescription="Email address of the sender for communication"
                                />
                            </div>
                            <div className="input-group">
                                <label htmlFor="contact-mobile">Mobile</label>
                                <input 
                                    type="text" 
                                    id="contact-mobile" 
                                    name="mobile" 
                                    placeholder="+1 (234) 567..." 
                                    toolparamdescription="Optional phone or WhatsApp contact number"
                                />
                            </div>
                        </div>
                        <div className="input-group">
                            <label htmlFor="contact-message">Message <span className="required-star">*</span></label>
                            <textarea 
                                id="contact-message" 
                                name="message" 
                                placeholder="I have a project idea regarding NLP..." 
                                rows="4" 
                                required
                                toolparamdescription="The project details, role opportunity, or message for Aniket"
                            ></textarea>
                        </div>

                        <button type="submit" className="contact-submit" disabled={isSubmitting} aria-label="Send contact message">
                            {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'} <FaPaperPlane aria-hidden="true" />
                        </button>

                        {status && (
                            <div className={`form-feedback ${status.includes('received') ? 'success' : 'error'}`} role="status">
                                {status}
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactSection;
