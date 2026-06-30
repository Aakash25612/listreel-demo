import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Check } from 'lucide-react';
import AppShell from '../../components/AppShell';
import { aiSteps, uploadPhotos } from '../../data/mockData';

export default function CreateTour() {
  const navigate = useNavigate();
  const [uploaded, setUploaded] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!processing) return;
    let i = 0;
    const run = () => {
      if (i >= aiSteps.length) {
        setDone(true);
        return;
      }
      setStepIndex(i);
      setTimeout(() => {
        i += 1;
        run();
      }, aiSteps[i].duration);
    };
    run();
  }, [processing]);

  return (
    <AppShell>
      <h1 className="page-title">New virtual tour</h1>
      <p className="page-sub">Upload listing photos — AI handles the rest</p>

      {!uploaded && (
        <button
          type="button"
          className="upload-zone"
          onClick={() => setUploaded(true)}
          style={{ width: '100%' }}
        >
          <Upload size={32} color="#0071e3" style={{ marginBottom: 12 }} />
          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>Drop photos here</div>
          <div style={{ fontSize: 14, color: '#6e6e73' }}>or click to browse · JPG, PNG · up to 50 photos</div>
        </button>
      )}

      {uploaded && !processing && !done && (
        <>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ fontWeight: 600 }}>Malibu Beach House</div>
                <div style={{ fontSize: 13, color: '#6e6e73' }}>{uploadPhotos.length} photos selected</div>
              </div>
              <button type="button" className="btn btn-primary" onClick={() => setProcessing(true)}>
                Generate 360° tour
              </button>
            </div>
            <div className="upload-grid">
              {uploadPhotos.map((src, i) => (
                <img key={i} src={src} alt="" />
              ))}
            </div>
          </div>
        </>
      )}

      {processing && (
        <div className="card ai-progress">
          <div style={{ fontWeight: 600, marginBottom: 16 }}>
            {done ? 'Tour ready' : 'Building your virtual tour…'}
          </div>
          {aiSteps.map((s, i) => (
            <div
              key={s.label}
              className={`ai-step${i < stepIndex ? ' done' : ''}${i === stepIndex && !done ? ' active' : ''}${done ? ' done' : ''}`}
            >
              <span className="step-dot" />
              {s.label}
              {(i < stepIndex || done) && <Check size={14} color="#34c759" style={{ marginLeft: 'auto' }} />}
            </div>
          ))}
          {done && (
            <button type="button" className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/tour/t1')}>
              Preview tour
            </button>
          )}
        </div>
      )}
    </AppShell>
  );
}
