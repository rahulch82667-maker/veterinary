"use client";

const locations = [
  {
    name: "Webster Ave",
    address: "123 Webster Avenue, Bronx, NY 10457",
    phone: "(718) 635-3001",
    hours: "Mon–Fri: 8am–7pm | Sat: 9am–4pm | Sun: Closed",
    features: ["Full-service hospital", "On-site pharmacy", "Grooming", "Boarding"],
    color: "#c0392b",
  },
  {
    name: "Westchester Rd",
    address: "456 Westchester Road, Bronx, NY 10461",
    phone: "(718) 635-3002",
    hours: "Mon–Fri: 8am–6pm | Sat: 9am–3pm | Sun: Closed",
    features: ["Wellness & prevention", "Dental suite", "Diagnostics lab", "Surgery"],
    color: "#a93226",
  },
];

export default function LocationsSection() {
  return (
    <section className="locations-section">
      <style>{`
        .locations-section {
          background: #1a1a1a;
          padding: 80px 24px;
        }
        .locations-inner {
          max-width: 1280px;
          margin: 0 auto;
        }
        .locations-header {
          text-align: center;
          margin-bottom: 48px;
        }
        .locations-header h2 {
          font-family: 'Oswald', sans-serif;
          font-size: clamp(30px, 4vw, 44px);
          font-weight: 700;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }
        .locations-header h2 span {
          color: #c0392b;
        }
        .locations-header .line {
          width: 60px;
          height: 3px;
          background: #c0392b;
          margin: 0 auto 14px;
        }
        .locations-header p {
          font-size: 14px;
          color: #aaa;
          max-width: 480px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .locations-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }
        .location-card {
          background: #252525;
          border-radius: 12px;
          padding: 36px 32px;
          border: 1px solid #333;
          transition: all 0.3s;
          position: relative;
          overflow: hidden;
        }
        .location-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: #c0392b;
        }
        .location-card:hover {
          border-color: #c0392b;
          transform: translateY(-3px);
          box-shadow: 0 10px 40px rgba(192,57,43,0.12);
        }
        .location-name {
          font-family: 'Oswald', sans-serif;
          font-size: 22px;
          font-weight: 600;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 6px;
        }
        .location-name .pin {
          font-size: 18px;
          margin-right: 8px;
        }
        .location-address {
          font-size: 13px;
          color: #aaa;
          margin-bottom: 6px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .location-phone {
          font-size: 13px;
          font-weight: 700;
          color: #c0392b;
          margin-bottom: 4px;
        }
        .location-hours {
          font-size: 12px;
          color: #888;
          margin-bottom: 18px;
          padding-bottom: 18px;
          border-bottom: 1px solid #333;
        }
        .location-features {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .location-feature {
          font-size: 11px;
          font-weight: 600;
          color: #fff;
          background: rgba(192,57,43,0.2);
          padding: 5px 12px;
          border-radius: 20px;
          border: 1px solid rgba(192,57,43,0.3);
          letter-spacing: 0.3px;
        }
        .location-cta {
          margin-top: 20px;
          display: inline-block;
          background: #c0392b;
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          padding: 10px 20px;
          border-radius: 4px;
          border: none;
          cursor: pointer;
          transition: background 0.2s;
        }
        .location-cta:hover {
          background: #a93226;
        }

        @media (max-width: 800px) {
          .locations-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="locations-inner">
        <div className="locations-header">
          <h2>Our <span>Locations</span></h2>
          <div className="line" />
          <p>Two convenient Bronx locations to serve you and your pet.</p>
        </div>

        <div className="locations-grid">
          {locations.map((loc) => (
            <div className="location-card" key={loc.name}>
              <div className="location-name">
                <span className="pin">📍</span>
                {loc.name}
              </div>
              <div className="location-address">📌 {loc.address}</div>
              <div className="location-phone">📞 {loc.phone}</div>
              <div className="location-hours">🕐 {loc.hours}</div>

              <div className="location-features">
                {loc.features.map((f) => (
                  <span className="location-feature" key={f}>{f}</span>
                ))}
              </div>

              <button className="location-cta">Book Appointment</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}