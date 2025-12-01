import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(styles.visible);
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (heroRef.current) {
            observer.observe(heroRef.current);
        }

        return () => {
            if (heroRef.current) {
                observer.unobserve(heroRef.current);
            }
        };
    }, []);

    return (
        <section id="home" className={styles.hero} ref={heroRef}>
            <div className={styles.heroOverlay}></div>
            <div className={styles.heroContent}>
                <div className={styles.heroText}>
                    <h1 className={styles.heroTitle}>
                        <span className={styles.smallText}>Welcome to</span>
                        Blossom Haven
                    </h1>
                    <p className={styles.heroSubtitle}>
                        Where Nature's Beauty Meets Artistry
                    </p>
                    <p className={styles.heroDescription}>
                        Discover exquisite floral arrangements crafted with passion and care.
                        From timeless roses to rare orchids, we bring the garden's finest blooms to you.
                    </p>
                    <div className={styles.heroButtons}>
                        <a href="#gallery" className="btn btn-primary">
                            Explore Gallery
                        </a>
                        <a href="#contact" className="btn btn-secondary">
                            Order Now
                        </a>
                    </div>
                </div>
            </div>
            <div className={styles.floatingPetals}>
                <span className={styles.petal}>🌸</span>
                <span className={styles.petal}>🌺</span>
                <span className={styles.petal}>🌼</span>
                <span className={styles.petal}>🌷</span>
                <span className={styles.petal}>🌹</span>
            </div>
            <div className={styles.scrollIndicator}>
                <span></span>
            </div>
        </section>
    );
};

export default Hero;
