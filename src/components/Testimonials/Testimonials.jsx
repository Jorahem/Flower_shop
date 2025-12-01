import styles from './Testimonials.module.css';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            name: 'Sarah Johnson',
            role: 'Bride',
            image: 'https://i.pravatar.cc/150?img=1',
            rating: 5,
            text: 'Blossom Haven made our wedding absolutely magical! The floral arrangements were beyond our wildest dreams. Every detail was perfect, and our guests are still talking about how beautiful everything looked.',
        },
        {
            id: 2,
            name: 'Michael Chen',
            role: 'Business Owner',
            image: 'https://i.pravatar.cc/150?img=12',
            rating: 5,
            text: 'We order corporate arrangements monthly, and they never disappoint. The quality is consistently outstanding, and their delivery service is impeccable. Highly professional team!',
        },
        {
            id: 3,
            name: 'Emily Rodriguez',
            role: 'Customer',
            image: 'https://i.pravatar.cc/150?img=5',
            rating: 5,
            text: 'I sent a bouquet to my mom for her birthday, and she was over the moon! The roses were fresh and absolutely gorgeous. The personal touch and care showed in every petal.',
        },
        {
            id: 4,
            name: 'David Thompson',
            role: 'Event Planner',
            image: 'https://i.pravatar.cc/150?img=15',
            rating: 5,
            text: 'As an event planner, I rely on Blossom Haven for all my high-profile events. Their creativity and attention to detail are unmatched. They consistently exceed expectations!',
        },
        {
            id: 5,
            name: 'Lisa Martinez',
            role: 'Customer',
            image: 'https://i.pravatar.cc/150?img=9',
            rating: 5,
            text: 'The custom arrangement they created for our anniversary was breathtaking! They really listened to what we wanted and delivered something truly special. Worth every penny!',
        },
        {
            id: 6,
            name: 'James Wilson',
            role: 'Groom',
            image: 'https://i.pravatar.cc/150?img=13',
            rating: 5,
            text: "Best decision we made for our wedding! The team's expertise helped us choose the perfect flowers for our theme. Everything was flawless from start to finish.",
        },
    ];

    return (
        <section id="testimonials" className={styles.testimonials}>
            <div className="container">
                <h2 className="section-title">What Our Customers Say</h2>
                <p className={styles.testimonialsSubtitle}>
                    Hear from those who have experienced our passion for flowers
                </p>

                <div className={styles.testimonialsGrid}>
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={testimonial.id}
                            className={styles.testimonialCard}
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >
                            <div className={styles.quoteIcon}>"</div>
                            <div className={styles.stars}>
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <span key={i} className={styles.star}>⭐</span>
                                ))}
                            </div>
                            <p className={styles.testimonialText}>{testimonial.text}</p>
                            <div className={styles.authorInfo}>
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className={styles.authorImage}
                                    loading="lazy"
                                />
                                <div className={styles.authorDetails}>
                                    <h4 className={styles.authorName}>{testimonial.name}</h4>
                                    <p className={styles.authorRole}>{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
