"use client";

import { useState } from "react";

const testimonials = [
  {
    name: "Maria G.",
    pet: "Max (Golden Retriever)",
    text: "Dr. Rodriguez and the team are absolutely wonderful. They took such great care of Max during his surgery and kept me updated every step of the way. I wouldn't trust anyone else with my fur baby!",
    stars: 5,
  },
  {
    name: "James T.",
    pet: "Luna (Siamese Cat)",
    text: "I've been bringing Luna here for 5 years now. The staff is always friendly, the facility is clean, and they genuinely care about my cat's well-being. Highly recommend!",
    stars: 5,
  },
  {
    name: "Sofia R.",
    pet: "Rocky (French Bulldog)",
    text: "From the moment we walked in, we felt welcomed. They explained everything clearly and Rocky actually seemed happy to be there! The dental cleaning made such a difference.",
    stars: 5,
  },
  {
    name: "David K.",
    pet: "Bella (Labrador Mix)",
    text: "The emergency care we received was outstanding. Bella had eaten something she shouldn't have, and they saw us immediately. Fast, professional, and compassionate. Thank you!",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="testimonials-section">
      <style>{`
        .testimonials-section {
          background: #fcfcfc;
          padding: 80px 24px;
        }
        .testimonials-inner {
          max-width: 1280px;
          margin: 0 auto;
        }
        .testimonials-header {
          text-align: center;
          margin-bottom: 48px;
        }
        .testimonials-header h2 {
          font-family: 'Oswald', sans-serif;
          font-size: clamp(30px, 4vw, 44px);
          font-weight: 700;
          color: #1a1a1a;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }
        .testimonials-header h2 span {
          color: #c0392b;
        }
        .testimonials-header .line {
          width: 60px;
          height: 3px;
          background: #c0392b;
          margin: 0 auto 14px;
        }
        .testimonials-header p {
          font-size: 14px;
          color: #777;
          max-width: 480px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }
        .testimonial-card {
          background: #fff;
          border-radius: 12px;
          padding: 32px 28px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
          border: 1px solid #eee;
          transition: all 0.3s;
        }
        .testimonial-card:hover {
          box-shadow: 0 8px 32px rgba(0,0,0,0.10);
          transform: translateY(-2px);
        }
        .testimonial-stars {
          color: #d4a017;
          font-size: 16px;
          letter-spacing: 2px;
          margin-bottom: 14px;
        }
        .testimonial-text {
          font-size: 14px;
          line-height: 1.7;
          color: #555;
          font-style: italic;
          margin-bottom: 18px;
        }
        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .testimonial-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: linear-gradient(135deg, #c0392b, #e74c3c);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-weight: 700;
          font-size: 16px;
          flex-shrink: 0;
        }
        .testimonial-info h4 {
          font-size: 14px;
          font-weight: 700;
          color: #1a1a1a;
        }
        .testimonial-info p {
          font-size: 12px;
          color: #999;
        }

        @media (max-width: 800px) {
          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="testimonials-inner">
        <div className="testimonials-header">
          <h2>What <span>Clients Say</span></h2>
          <div className="line" />
          <p>Real stories from pet parents who trust us with their furry family members.</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-stars">
                {"★".repeat(t.stars)}{"☆".repeat(5 - t.stars)}
              </div>
              <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {t.name.charAt(0)}
                </div>
                <div className="testimonial-info">
                  <h4>{t.name}</h4>
                  <p>{t.pet}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}