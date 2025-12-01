import styles from './Footer.module.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { name: 'Facebook', icon: '📘', url: '#' },
        { name: 'Instagram', icon: '📷', url: '#' },
        { name: 'Pinterest', icon: '📌', url: '#' },
        { name: 'Twitter', icon: '🐦', url: '#' },
    ];

    const quickLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Services', href: '#services' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerContent}>
                    <div className={styles.footerSection}>
                        <div className={styles.footerLogo}>
                            <span className={styles.logoIcon}>🌸</span>
                            <span className={styles.logoText}>Blossom Haven</span>
                        </div>
                        <p className={styles.footerDescription}>
                            Bringing nature's beauty to life through exquisite floral artistry.
                            Your trusted florist for over 25 years.
                        </p>
                        <div className={styles.socialLinks}>
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    className={styles.socialLink}
                                    aria-label={social.name}
                                    title={social.name}
                                >
                                    <span>{social.icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className={styles.footerSection}>
                        <h3 className={styles.footerTitle}>Quick Links</h3>
                        <ul className={styles.footerLinks}>
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href}>{link.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.footerSection}>
                        <h3 className={styles.footerTitle}>Contact Info</h3>
                        <ul className={styles.contactList}>
                            <li>
                                <span className={styles.contactIcon}>📍</span>
                                123 Blossom Street, Garden City, FL 12345
                            </li>
                            <li>
                                <span className={styles.contactIcon}>📞</span>
                                (555) 123-4567
                            </li>
                            <li>
                                <span className={styles.contactIcon}>✉️</span>
                                hello@blossomhaven.com
                            </li>
                        </ul>
                    </div>

                    <div className={styles.footerSection}>
                        <h3 className={styles.footerTitle}>Newsletter</h3>
                        <p className={styles.newsletterText}>
                            Subscribe to get special offers and updates on our latest blooms!
                        </p>
                        <form className={styles.newsletterForm}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className={styles.newsletterInput}
                            />
                            <button type="submit" className={styles.newsletterBtn}>
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <p className={styles.copyright}>
                        © {currentYear} Blossom Haven. All rights reserved.
                    </p>
                    <div className={styles.footerBottomLinks}>
                        <a href="#">Privacy Policy</a>
                        <span className={styles.separator}>•</span>
                        <a href="#">Terms of Service</a>
                        <span className={styles.separator}>•</span>
                        <a href="#">Shipping Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
