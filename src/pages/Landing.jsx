import { Link } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';
import { listings } from '../data/mockData';

export default function Landing() {
  const featured = listings[0];

  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="logo">
          <Compass size={22} color="#0071e3" />
          ListReel
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to="/login" className="btn btn-ghost">Sign in</Link>
          <Link to="/login" className="btn btn-primary">Try demo</Link>
        </div>
      </nav>

      <section className="hero">
        <span className="badge badge-360" style={{ marginBottom: 14 }}>AI-powered 360° tours</span>
        <h1>Turn Airbnb photos into virtual walkthroughs.</h1>
        <p>
          Upload your listing photos. ListReel builds an interactive 360° tour
          guests can explore before they book.
        </p>
        <div className="hero-actions">
          <Link to="/login" className="btn btn-primary">
            Open host dashboard <ArrowRight size={16} />
          </Link>
          <Link to={`/tour/${featured.id}`} className="btn btn-secondary">View sample tour</Link>
        </div>
      </section>

      <div className="hero-preview">
        <img src={featured.cover} alt={featured.title} />
        <div className="hero-preview-overlay">
          <div>
            <div style={{ fontWeight: 600, fontSize: 18 }}>{featured.title}</div>
            <div style={{ fontSize: 14, opacity: 0.85 }}>{featured.rooms} rooms · {featured.views.toLocaleString()} guest views</div>
          </div>
        </div>
      </div>

      <section className="steps">
        <div className="step">
          <div className="step-num">01</div>
          <h3>Upload photos</h3>
          <p>Drop in your existing Airbnb gallery — no special camera needed.</p>
        </div>
        <div className="step">
          <div className="step-num">02</div>
          <h3>AI builds the tour</h3>
          <p>Depth mapping and stitching create seamless 360° scenes with room navigation.</p>
        </div>
        <div className="step">
          <div className="step-num">03</div>
          <h3>Share & convert</h3>
          <p>Embed on your listing or share a link. Hosts see 2× more booking inquiries.</p>
        </div>
      </section>
    </div>
  );
}
