"use client";

export default function Footer() {
  return (
    <footer className="footer">
      <style>{`
        .footer {
          background: #0d0d0d;
          padding: 60px 24px 20px;
          border-top: 3px solid #c0392b;
        }
        .footer-inner {
          max-width: 1280px;
          margin: 0 auto;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 40px;
        }
        .footer-brand .logo-icon {
          width: 48px;
          height: 48px;
          background: #c0392b;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          color: #fff;
          font-weight: 700;
          margin-bottom: 12px;
          box-shadow: 0 2px 8px rgba(192,57,43,0.35);
        }
        .footer-brand h3 {
          font-family: 'Oswald', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #c0392b;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 2px;
        }
        .footer-brand .sub {
          font-size: 10px;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 14px;
        }
        .footer-brand p {
          font-size: 13px;
          color: #888;
          line-height: 1.7;
          max-width: 300px;
        }
        .footer-col h4 {
          font-family: 'Oswald', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 16px;
        }
        .footer-col a {
          display: block;
          font-size: 13px;
          color: #888;
          margin-bottom: 8px;
          transition: color 0.2s;
        }
        .footer-col a:hover {
          color: #c0392b;
        }
        .footer-social {
          display: flex;
          gap: 10px;
          margin-top: 16px;
        }
        .footer-social a {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #252525;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          color: #888;
          transition: all 0.2s;
          border: 1px solid #333;
        }
        .footer-social a:hover {
          background: #c0392b;
          color: #fff;
          border-color: #c0392b;
        }
        .footer-bottom {
          border-top: 1px solid #222;
          padding-top: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }
        .footer-bottom p {
          font-size: 12px;
          color: #666;
        }
        .footer-bottom a {
          font-size: 12px;
          color: #666;
          transition: color 0.2s;
        }
        .footer-bottom a:hover {
          color: #c0392b;
        }

        @media (max-width: 800px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 30px;
          }
          .footer-brand {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo-icon">🐾</div>
            <h3>Bronx</h3>
            <div className="sub">Veterinary Center</div>
            <p>Providing compassionate, expert veterinary care for your beloved pets since 2005.</p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="YouTube">▶️</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <a href="#">Wellness Exams</a>
            <a href="#">Dental Care</a>
            <a href="#">Surgery</a>
            <a href="#">Vaccinations</a>
            <a href="#">Emergency Care</a>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <a href="#">About Us</a>
            <a href="#">Our Team</a>
            <a href="#">Pharmacy</a>
            <a href="#">Resources</a>
            <a href="#">Contact</a>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <a href="tel:7186353001">📞 (718) 635-3001</a>
            <a href="mailto:info@bronxveterinary.com">✉️ info@bronxveterinary.com</a>
            <a href="#">📍 Webster Ave</a>
            <a href="#">📍 Westchester Rd</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Bronx Veterinary Center. All rights reserved.</p>
          <div style={{ display: "flex", gap: 16 }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}