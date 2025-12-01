import { useState, useEffect, useRef } from 'react';
import styles from './FlowerGallery.module.css';

const FlowerGallery = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [visibleFlowers, setVisibleFlowers] = useState([]);
    const galleryRef = useRef(null);

    const flowers = [
        { id: 1, name: 'Red Rose', category: 'roses', image: 'https://images.unsplash.com/photo-1518895312237-a9e23508077d?w=600&q=80', description: 'Symbol of love and passion' },
        { id: 2, name: 'White Rose', category: 'roses', image: 'https://images.unsplash.com/photo-1561627232-7f3e5c9b5e15?w=600&q=80', description: 'Pure elegance and innocence' },
        { id: 3, name: 'Pink Rose', category: 'roses', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80', description: 'Grace and appreciation' },
        { id: 4, name: 'Yellow Rose', category: 'roses', image: 'https://images.unsplash.com/photo-1587814213271-7a6b8c0b8e5f?w=600&q=80', description: 'Friendship and joy' },
        { id: 5, name: 'Red Tulip', category: 'tulips', image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600&q=80', description: 'Perfect love declaration' },
        { id: 6, name: 'Yellow Tulip', category: 'tulips', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=600&q=80', description: 'Cheerful thoughts' },
        { id: 7, name: 'Pink Tulip', category: 'tulips', image: 'https://images.unsplash.com/photo-1515965075833-c7b8c3e49d2e?w=600&q=80', description: 'Caring and attachment' },
        { id: 8, name: 'Purple Tulip', category: 'tulips', image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&q=80', description: 'Royalty and elegance' },
        { id: 9, name: 'Sunflower', category: 'sunflowers', image: 'https://images.unsplash.com/photo-1597848212624-e530d5e6c80f?w=600&q=80', description: 'Adoration and loyalty' },
        { id: 10, name: 'White Lily', category: 'lilies', image: 'https://images.unsplash.com/photo-1594187315928-071a2f4e9e6d?w=600&q=80', description: 'Purity and virtue' },
        { id: 11, name: 'Pink Lily', category: 'lilies', image: 'https://images.unsplash.com/photo-1564682748578-1e21c17899b0?w=600&q=80', description: 'Prosperity and abundance' },
        { id: 12, name: 'Orange Lily', category: 'lilies', image: 'https://images.unsplash.com/photo-1606046604972-77cc76aee944?w=600&q=80', description: 'Confidence and pride' },
        { id: 13, name: 'Purple Orchid', category: 'orchids', image: 'https://images.unsplash.com/photo-1566164219483-2d3c648054a6?w=600&q=80', description: 'Luxury and strength' },
        { id: 14, name: 'White Orchid', category: 'orchids', image: 'https://images.unsplash.com/photo-1557173769-45cd8e4df9e8?w=600&q=80', description: 'Elegance and beauty' },
        { id: 15, name: 'Pink Peony', category: 'peonies', image: 'https://images.unsplash.com/photo-1586955303442-c80d854af682?w=600&q=80', description: 'Romance and prosperity' },
        { id: 16, name: 'White Peony', category: 'peonies', image: 'https://images.unsplash.com/photo-1588431997768-a03c37e30e1d?w=600&q=80', description: 'Bashfulness and compassion' },
        { id: 17, name: 'White Daisy', category: 'daisies', image: 'https://images.unsplash.com/photo-1516728043525-e2a44c6a2a07?w=600&q=80', description: 'Innocence and purity' },
        { id: 18, name: 'Pink Carnation', category: 'carnations', image: 'https://images.unsplash.com/photo-1557234985-0e31ebb87c86?w=600&q=80', description: 'Gratitude and admiration' },
        { id: 19, name: 'Red Carnation', category: 'carnations', image: 'https://images.unsplash.com/photo-1549667401-30a48d96c56c?w=600&q=80', description: 'Deep love and affection' },
        { id: 20, name: 'Blue Hydrangea', category: 'hydrangeas', image: 'https://images.unsplash.com/photo-1591857165760-7be4dbc097ed?w=600&q=80', description: 'Gratitude and understanding' },
        { id: 21, name: 'Pink Hydrangea', category: 'hydrangeas', image: 'https://images.unsplash.com/photo-1562088634-5c3c7b40eab0?w=600&q=80', description: 'Heartfelt emotion' },
        { id: 22, name: 'Yellow Chrysanthemum', category: 'chrysanthemums', image: 'https://images.unsplash.com/photo-1561994091-8b9fb7e3d78e?w=600&q=80', description: 'Slighted love' },
        { id: 23, name: 'White Chrysanthemum', category: 'chrysanthemums', image: 'https://images.unsplash.com/photo-1604748603731-1a45f44f7c77?w=600&q=80', description: 'Loyal love and truth' },
    ];

    const categories = [
        { id: 'all', name: 'All Flowers' },
        { id: 'roses', name: 'Roses' },
        { id: 'tulips', name: 'Tulips' },
        { id: 'sunflowers', name: 'Sunflowers' },
        { id: 'lilies', name: 'Lilies' },
        { id: 'orchids', name: 'Orchids' },
        { id: 'peonies', name: 'Peonies' },
        { id: 'daisies', name: 'Daisies' },
        { id: 'carnations', name: 'Carnations' },
        { id: 'hydrangeas', name: 'Hydrangeas' },
        { id: 'chrysanthemums', name: 'Chrysanthemums' },
    ];

    useEffect(() => {
        const filtered = selectedCategory === 'all'
            ? flowers
            : flowers.filter(flower => flower.category === selectedCategory);
        setVisibleFlowers(filtered);
    }, [selectedCategory]);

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

        const flowerCards = galleryRef.current?.querySelectorAll(`.${styles.flowerCard}`);
        flowerCards?.forEach((card) => observer.observe(card));

        return () => {
            flowerCards?.forEach((card) => observer.unobserve(card));
        };
    }, [visibleFlowers]);

    return (
        <section id="gallery" className={styles.gallery}>
            <div className="container">
                <h2 className="section-title">Our Flower Gallery</h2>
                <p className={styles.gallerySubtitle}>
                    Explore our curated collection of nature's finest blooms
                </p>

                <div className={styles.filterButtons}>
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            className={`${styles.filterBtn} ${selectedCategory === category.id ? styles.active : ''}`}
                            onClick={() => setSelectedCategory(category.id)}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                <div className={styles.flowerGrid} ref={galleryRef}>
                    {visibleFlowers.map((flower, index) => (
                        <div
                            key={flower.id}
                            className={styles.flowerCard}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className={styles.cardImage}>
                                <img src={flower.image} alt={flower.name} loading="lazy" />
                                <div className={styles.cardOverlay}>
                                    <h3>{flower.name}</h3>
                                    <p>{flower.description}</p>
                                    <button className="btn btn-primary">View Details</button>
                                </div>
                            </div>
                            <div className={styles.cardInfo}>
                                <h4>{flower.name}</h4>
                                <p>{flower.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FlowerGallery;
