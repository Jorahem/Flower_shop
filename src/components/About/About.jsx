import styles from './About.module.css';

const About = () => {
    return (
        <section id="about" className={styles.about}>
            <div className="container">
                <div className={styles.aboutContent}>
                    <div className={styles.aboutImage}>
                        <div className={styles.imageWrapper}>
                            <img
                                src="https://images.unsplash.com/photo-1487070183336-b863922373d4?w=800&q=80"
                                alt="Florist arranging beautiful flowers"
                                loading="lazy"
                            />
                            <div className={styles.imageBadge}>
                                <span className={styles.badgeNumber}>25+</span>
                                <span className={styles.badgeText}>Years of Excellence</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.aboutText}>
                        <h2 className="section-title">
                            Our Story
                            <span className={styles.subtitle}>Crafting Beauty Since 1998</span>
                        </h2>
                        <p className={styles.description}>
                            Welcome to <strong>Blossom Haven</strong>, where passion for flowers meets
                            unparalleled artistry. For over 25 years, we've been transforming life's
                            most precious moments into unforgettable memories through the timeless
                            beauty of flowers.
                        </p>
                        <p className={styles.description}>
                            Our master florists handpick each bloom from the finest growers around the
                            world, ensuring that every arrangement is a masterpiece of color, fragrance,
                            and emotion. From elegant roses to exotic orchids, we believe that flowers
                            speak a language all their own.
                        </p>
                        <div className={styles.features}>
                            <div className={styles.feature}>
                                <span className={styles.featureIcon}>🌺</span>
                                <div className={styles.featureText}>
                                    <h4>Premium Quality</h4>
                                    <p>Only the freshest, hand-selected blooms</p>
                                </div>
                            </div>
                            <div className={styles.feature}>
                                <span className={styles.featureIcon}>🎨</span>
                                <div className={styles.featureText}>
                                    <h4>Expert Artistry</h4>
                                    <p>Award-winning floral designers</p>
                                </div>
                            </div>
                            <div className={styles.feature}>
                                <span className={styles.featureIcon}>💝</span>
                                <div className={styles.featureText}>
                                    <h4>Made with Love</h4>
                                    <p>Every arrangement tells a unique story</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
