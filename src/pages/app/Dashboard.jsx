import { useNavigate, Link } from 'react-router-dom';
import { Eye, Star, PlusCircle } from 'lucide-react';
import AppShell from '../../components/AppShell';
import { listings, stats } from '../../data/mockData';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <AppShell>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-sub">Your virtual tours and guest engagement</p>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-label">Total tour views</div>
          <div className="stat-value">{stats.totalViews.toLocaleString()}</div>
          <div className="stat-note">↑ 18% this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Listing engagement</div>
          <div className="stat-value">{stats.avgEngagement}</div>
          <div className="stat-note">vs. photos only</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Booking inquiry lift</div>
          <div className="stat-value">{stats.bookingLift}</div>
          <div className="stat-note">Industry avg.</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Live tours</div>
          <div className="stat-value">{stats.toursLive}</div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>Your tours</h2>
        <Link to="/app/create" className="btn btn-primary btn-sm">
          <PlusCircle size={15} /> New tour
        </Link>
      </div>

      <div className="tour-grid">
        {listings.map((t) => (
          <article
            key={t.id}
            className="card tour-card"
            onClick={() => t.status === 'live' && navigate(`/tour/${t.id}`)}
            onKeyDown={(e) => e.key === 'Enter' && t.status === 'live' && navigate(`/tour/${t.id}`)}
            role="button"
            tabIndex={0}
          >
            <img src={t.cover} alt={t.title} />
            <div className="tour-card-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3>{t.title}</h3>
                <span className={`badge badge-${t.status}`}>{t.status === 'live' ? 'Live' : 'Processing'}</span>
              </div>
              <p style={{ fontSize: 13, color: '#6e6e73' }}>{t.location}</p>
              <div className="tour-meta">
                {t.rating && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Star size={13} fill="#1d1d1f" /> {t.rating}
                  </span>
                )}
                {t.rooms > 0 && <span>{t.rooms} rooms</span>}
                {t.views > 0 && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Eye size={13} /> {t.views.toLocaleString()} views
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
