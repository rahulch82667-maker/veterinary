"use client";

export default function AboutSection() {
  return (
    <section className="about-section">
      <style>{`
        .about-section {
          background: #fcfcfc;
          padding: 80px 24px;
        }
        .about-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 60px;
        }
        .about-image-wrap {
          flex: 0 0 420px;
          height: 420px;
          border-radius: 12px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 12px 40px rgba(0,0,0,0.10);
          background: linear-gradient(135deg, #c0392b, #e74c3c);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .about-image-wrap span {
          font-size: 120px;
          opacity: 0.2;
          position: absolute;
        }
        .about-image-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          position: relative;
          z-index: 1;
        }
        .about-image-inner .big-emoji {
          font-size: 80px;
        }
        .about-image-inner p {
          color: #fff;
          font-weight: 600;
          font-size: 14px;
          letter-spacing: 1px;
          text-transform: uppercase;
          opacity: 0.9;
        }
        .about-text h2 {
          font-family: 'Oswald', sans-serif;
          font-size: clamp(30px, 4vw, 44px);
          font-weight: 700;
          color: #1a1a1a;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }
        .about-text h2 span {
          color: #c0392b;
        }
        .about-line {
          width: 60px;
          height: 3px;
          background: #c0392b;
          margin-bottom: 20px;
        }
        .about-text p {
          font-size: 15px;
          line-height: 1.7;
          color: #555;
          margin-bottom: 16px;
          max-width: 620px;
        }
        .about-features {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 20px;
        }
        .about-feature {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          font-weight: 600;
          color: #1a1a1a;
        }
        .about-feature .check {
          width: 24px;
          height: 24px;
          background: #c0392b;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 12px;
          flex-shrink: 0;
        }

        @media (max-width: 900px) {
          .about-inner {
            flex-direction: column;
            gap: 40px;
          }
          .about-image-wrap {
            flex: none;
            width: 100%;
            max-width: 420px;
            height: 300px;
          }
          .about-features {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="about-inner">
        <div className="about-image-wrap">
          <span>🐾</span>
          <div className="about-image-inner">
            <span className="big-emoji">❤️</span>
            <p>Compassionate Care</p>
          </div>
        </div>
        <div className="about-text">
          <h2>About <span>Bronx Veterinary</span></h2>
          <div className="about-line" />
          <p>
            At Bronx Veterinary Center, we believe that every pet deserves
            compassionate, expert care. Our dedicated team of veterinarians
            and support staff is committed to providing the highest quality
            medical services in a warm, welcoming environment.
          </p>
          <p>
            From routine check-ups to advanced surgical procedures, we treat
            your furry family members with the same love and attention we
            give our own. Your pet's health and happiness are our
            top priorities.
          </p>
          <div className="about-features">
            <div className="about-feature">
              <span className="check">✓</span>
              20+ Years Experience
            </div>
            <div className="about-feature">
              <span className="check">✓</span>
              AAHA Accredited
            </div>
            <div className="about-feature">
              <span className="check">✓</span>
              Compassionate Team
            </div>
            <div className="about-feature">
              <span className="check">✓</span>
              State-of-the-Art Facility
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}