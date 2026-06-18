"use client";

const stats = [
  { value: "20+", label: "Years of Experience" },
  { value: "15K+", label: "Happy Pets Treated" },
  { value: "2", label: "Convenient Locations" },
  { value: "98%", label: "Client Satisfaction" },
];

export default function StatsSection() {
  return (
    <section className="stats-section">
      <style>{`
        .stats-section {
          background: linear-gradient(135deg, #c0392b, #a93226);
          padding: 60px 24px;
        }
        .stats-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        .stat-item {
          text-align: center;
          padding: 20px;
        }
        .stat-value {
          font-family: 'Oswald', sans-serif;
          font-size: clamp(36px, 5vw, 56px);
          font-weight: 700;
          color: #fff;
          line-height: 1;
          margin-bottom: 6px;
        }
        .stat-label {
          font-size: 13px;
          font-weight: 600;
          color: rgba(255,255,255,0.85);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .stat-divider {
          width: 30px;
          height: 2px;
          background: rgba(255,255,255,0.4);
          margin: 10px auto;
        }

        @media (max-width: 800px) {
          .stats-inner {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
        }
        @media (max-width: 480px) {
          .stats-inner {
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }
          .stat-item {
            padding: 12px;
          }
        }
      `}</style>

      <div className="stats-inner">
        {stats.map((s) => (
          <div className="stat-item" key={s.label}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-divider" />
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}