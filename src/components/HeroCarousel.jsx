import { useState, useEffect } from 'react';

const slides = [
  {
    tag: 'Autumn & Winter Atelier 2026',
    title: (
      <>
        Keanggunan Hangat <br /> dalam <span>Espresso.</span>
      </>
    ),
    desc: 'Kurasi busana berpotongan presisi yang mempertemukan kelembutan warm ivory, ketegasan espresso brown, dan aksen deep maroon.',
    cta: 'Telusuri Koleksi',
    badge: 'Edisi Kurasi • 2026',
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80',
  },
  {
    tag: 'Tailored Heritage',
    title: (
      <>
        Siluet Klasik, <br /> Sentuhan <span>Maroon.</span>
      </>
    ),
    desc: 'Material pilihan bertekstur mewah yang dirancang untuk menemani langkah Anda dari pertemuan siang hingga jamuan malam.',
    cta: 'Lihat Katalog',
    badge: 'Jahitan Presisi',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
  },
];

export default function HeroCarousel({ onExploreClick }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-banner">
      <div
        className="hero-track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div className="hero-slide" key={idx}>
            <div className="hero-text">
              <div className="editorial-pill">
                <span className="maroon-dot"></span>
                {slide.tag}
              </div>
              <h2>{slide.title}</h2>
              <p>{slide.desc}</p>
              <button className="btn-maroon" onClick={onExploreClick}>
                {slide.cta} <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>

            <div className="hero-artwork">
              <div className="ivory-frame">
                <img
                  src={slide.img}
                  alt={slide.tag}
                  onError={(e) => {
                    e.target.src = 'https://picsum.photos/400/500';
                  }}
                />
                <div className="atelier-tag">{slide.badge}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hero-dots">
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={`dot-btn ${currentIndex === idx ? 'active' : ''}`}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
