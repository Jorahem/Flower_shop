import { useState } from 'react';
import styles from './Contact.module.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^[\d\s\-+()]{10,}$/.test(formData.phone)) {
            newErrors.phone = 'Please enter a valid phone number';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validateForm();

        if (Object.keys(newErrors).length === 0) {
            // Form is valid
            console.log('Form submitted:', formData);
            setSubmitted(true);
            setFormData({ name: '', email: '', phone: '', message: '' });
            setTimeout(() => setSubmitted(false), 5000);
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <section id="contact" className={styles.contact}>
            <div className="container">
                <h2 className="section-title">Get in Touch</h2>
                <p className={styles.contactSubtitle}>
                    We'd love to hear from you. Reach out for inquiries, custom orders, or just to say hello!
                </p>

                <div className={styles.contactContent}>
                    <div className={styles.contactInfo}>
                        <div className={styles.infoCard}>
                            <div className={styles.infoIcon}>📍</div>
                            <h3>Visit Us</h3>
                            <p>123 Blossom Street</p>
                            <p>Garden City, FL 12345</p>
                        </div>

                        <div className={styles.infoCard}>
                            <div className={styles.infoIcon}>📞</div>
                            <h3>Call Us</h3>
                            <p>(555) 123-4567</p>
                            <p>Mon-Sat: 9am - 7pm</p>
                        </div>

                        <div className={styles.infoCard}>
                            <div className={styles.infoIcon}>✉️</div>
                            <h3>Email Us</h3>
                            <p>hello@blossomhaven.com</p>
                            <p>orders@blossomhaven.com</p>
                        </div>

                        <div className={styles.infoCard}>
                            <div className={styles.infoIcon}>🕒</div>
                            <h3>Business Hours</h3>
                            <p>Monday - Friday: 9am - 7pm</p>
                            <p>Saturday: 10am - 6pm</p>
                            <p>Sunday: Closed</p>
                        </div>
                    </div>

                    <div className={styles.contactForm}>
                        <form onSubmit={handleSubmit} noValidate>
                            <div className={styles.formGroup}>
                                <label htmlFor="name">Full Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={errors.name ? styles.error : ''}
                                    placeholder="Enter your full name"
                                />
                                {errors.name && <span className={styles.errorMessage}>{errors.name}</span>}
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="email">Email Address *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={errors.email ? styles.error : ''}
                                    placeholder="your.email@example.com"
                                />
                                {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="phone">Phone Number *</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className={errors.phone ? styles.error : ''}
                                    placeholder="(555) 123-4567"
                                />
                                {errors.phone && <span className={styles.errorMessage}>{errors.phone}</span>}
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="message">Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className={errors.message ? styles.error : ''}
                                    rows="5"
                                    placeholder="Tell us about your floral needs..."
                                ></textarea>
                                {errors.message && <span className={styles.errorMessage}>{errors.message}</span>}
                            </div>

                            {submitted && (
                                <div className={styles.successMessage}>
                                    ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
                                </div>
                            )}

                            <button type="submit" className="btn btn-primary">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
