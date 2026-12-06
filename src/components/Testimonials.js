import React from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa6";
import { useLanguage } from "../context/LanguageContext";

const ratings = [
  { id: "khalid", rating: 5 },
  { id: "sarah", rating: 4 },
  { id: "mahmoud", rating: 5 },
  { id: "laila", rating: 4 },
];

function Testimonials() {
  const { t } = useLanguage();
  const s = t.testimonials;

  return (
    <section className="section section-alt" id="Testimonials">
      <div className="container">
        <div className="section-head">
          <h2 className="title">{s.title}</h2>
          <p className="lead">{s.lead}</p>
        </div>

        <div className="quote-grid">
          {ratings.map(({ id, rating }) => {
            const { name, feedback } = s.items[id];
            return (
              <figure className="quote" key={id}>
                <FaQuoteLeft className="quote-mark" aria-hidden="true" />
                <blockquote>{feedback}</blockquote>
                <figcaption>
                  <strong>{name}</strong>
                  <span className="stars" role="img" aria-label={s.starsLabel(rating)}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <FaStar key={n} className={n <= rating ? "on" : ""} />
                    ))}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;