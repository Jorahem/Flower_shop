import styles from './Services.module.css';

const Services = () => {
    const services = [
        {
            id: 1,
            icon: '💐',
            title: 'Custom Bouquets',
            description: 'Beautiful hand-tied bouquets crafted to perfection. Choose from our signature collections or create your own custom arrangement.',
            features: ['Fresh daily blooms', 'Expert hand-tying', 'Custom color schemes', 'Gift wrapping included']
        },
        {
            id: 2,
            icon: '🎨',
            title: 'Floral Arrangements',
            description: 'Stunning arrangements for any occasion. From elegant centerpieces to grand event displays, we bring your vision to life.',
            features: ['Weddings & events', 'Corporate arrangements', 'Seasonal designs', 'Unique vase selection']
        },
        {
            id: 3,
            icon: '🚚',
            title: 'Same-Day Delivery',
            description: 'Fast and reliable delivery service across the city. Fresh flowers delivered to your doorstep with care and precision.',
            features: ['Same-day delivery', 'Scheduled deliveries', 'Contactless options', 'Care instructions'],
        },
    ];

    return (
        <section id="services" className={styles.services}>
            <div className="container">
                <h2 className="section-title">Our Services</h2>
                <p className={styles.servicesSubtitle}>
                    Premium floral services tailored to your every need
                </p>

                <div className={styles.servicesGrid}>
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            className={styles.serviceCard}
                            style={{ animationDelay: `${index * 0.2}s` }}
                        >
                            <div className={styles.serviceIcon}>{service.icon}</div>
                            <h3 className={styles.serviceTitle}>{service.title}</h3>
                            <p className={styles.serviceDescription}>{service.description}</p>
                            <ul className={styles.featureList}>
                                {service.features.map((feature, idx) => (
                                    <li key={idx}>
                                        <span className={styles.checkmark}>✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <button className="btn btn-secondary">Learn More</button>
                        </div>
                    ))}
                </div>

                <div className={styles.cta}>
                    <h3>Need a custom arrangement?</h3>
                    <p>Our expert florists are ready to create something special just for you.</p>
                    <a href="#contact" className="btn btn-primary">Get in Touch</a>
                </div>
            </div>
        </section>
    );
};

export default Services;
