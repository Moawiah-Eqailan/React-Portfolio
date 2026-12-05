import React from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa6";

const testimonials = [
  {
    name: "Khalid",
    rating: 5,
    feedback: "The programming service he provided was excellent. I highly recommend working with him!",
  },
  {
    name: "Sarah",
    rating: 4,
    feedback: "Quick to work and creative, communication was good, but there's always room for improvement.",
  },
  {
    name: "Mahmoud",
    rating: 5,
    feedback: "The project was delivered on time with high quality.",
  },
  {
    name: "Laila",
    rating: 4,
    feedback: "The final result was very good, I will definitely work with him again.",
  },
];

function Testimonials() {
  return (
    <section className="section section-alt" id="Testimonials">
      <div className="container">
        <div className="section-head">
          <h2 className="title">Reviews</h2>
          <p className="lead">What people say after working with me.</p>
        </div>

        <div className="quote-grid">
          {testimonials.map(({ name, rating, feedback }) => (
            <figure className="quote" key={name}>
              <FaQuoteLeft className="quote-mark" aria-hidden="true" />
              <blockquote>{feedback}</blockquote>
              <figcaption>
                <strong>{name}</strong>
                <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <FaStar key={n} className={n <= rating ? "on" : ""} />
                  ))}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;