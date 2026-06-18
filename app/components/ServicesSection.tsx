"use client";

const services = [
  {
    icon: "🩺",
    title: "Wellness Exams",
    desc: "Comprehensive physical exams, vaccinations, and preventive care to keep your pet healthy and happy year-round.",
  },
  {
    icon: "🦷",
    title: "Dental Care",
    desc: "Professional cleanings, extractions, and oral health assessments to prevent dental disease and maintain a bright smile.",
  },
  {
    icon: "🔬",
    title: "Diagnostics",
    desc: "In-house laboratory, digital X-rays, and ultrasound technology for fast, accurate diagnosis of medical conditions.",
  },
  {
    icon: "🏥",
    title: "Surgery",
    desc: "Safe, modern surgical suites for spay/neuter, soft tissue, and orthopedic procedures with full monitoring.",
  },
  {
    icon: "💉",
    title: "Vaccinations",
    desc: "Customized vaccine protocols tailored to your pet's age, lifestyle, and risk factors for optimal protection.",
  },
  {
    icon: "🥗",
    title: "Nutrition",
    desc: "Personalized dietary plans and nutritional counseling to support your pet's overall health and well-being.",
  },
  {
    icon: "🐱",
    title: "Microchipping",
    desc: "Permanent identification with safe, quick microchip implantation to help reunite you with your lost pet.",
  },
  {
    icon: "🚑",
    title: "Emergency Care",
    desc: "Urgent medical attention for accidents, injuries, and sudden illnesses during business hours.",
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section">
      <style>{`
        .services-section {
          background: #1a1a1a;
          padding: 80px 24px;
        }
        .services-inner {
          max-width: 1280px;
          margin: 0 auto;
        }
        .services-header {
          text-align: center;
          margin-bottom: 48px;
        }
        .services-header h2 {
          font-family: 'Oswald', sans-serif;
          font-size: clamp(30px, 4vw, 44px);
          font-weight: 700;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }
        .services-header h2 span {
          color: #c0392b;
        }
        .services-header .line {
          width: 60px;
          height: 3px;
          background: #c0392b;
          margin: 0 auto 14px;
        }
        .services-header p {
          font-size: 14px;
          color: #aaa;
          max-width: 520px;
          margin: 0 auto;
          line-height: 1.6;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .service-card {
          background: #252525;
          border-radius: 10px;
          padding: 28px 20px;
          transition: all 0.3s;
          border: 1px solid #333;
          position: relative;
          overflow: hidden;
        }
        .service-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: #c0392b;
          transform: scaleX(0);
          transition: transform 0.3s;
        }
        .service-card:hover::before {
          transform: scaleX(1);
        }
        .service-card:hover {
          border-color: #c0392b;
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(192,57,43,0.15);
        }
        .service-card .icon {
          font-size: 36px;
          margin-bottom: 14px;
          display: block;
        }
        .service-card h3 {
          font-family: 'Oswald', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 10px;
        }
        .service-card p {
          font-size: 13px;
          color: #aaa;
          line-height: 1.6;
        }

        @media (max-width: 1100px) {
          .services-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 800px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 480px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="services-inner">
        <div className="services-header">
          <h2>Our <span>Services</span></h2>
          <div className="line" />
          <p>
            Comprehensive veterinary care tailored to your pet's needs — from routine
            wellness to advanced medical treatments.
          </p>
        </div>

        <div className="services-grid">
          {services.map((svc) => (
            <div className="service-card" key={svc.title}>
              <span className="icon">{svc.icon}</span>
              <h3>{svc.title}</h3>
              <p>{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}