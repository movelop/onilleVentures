import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const PLOT_PINS = [
  {
    id: 'A4',
    x: 22, y: 32,
    label: 'Land Acquisition',
    note: 'Verified titles, surveyed plots',
    coord: 'LAT 6.5244° N · LON 3.3792° E',
  },
  {
    id: 'B2',
    x: 68, y: 22,
    label: 'Build',
    note: 'Design-to-finish construction',
    coord: 'PLOT B2 / SEC. 04',
  },
  {
    id: 'C7',
    x: 50, y: 68,
    label: 'Resale & Lettings',
    note: 'Ready homes, fast handover',
    coord: 'C-OF-O ON FILE',
  },
];

const SitePlan = () => {
  const [active, setActive] = useState(PLOT_PINS[0].id);
  const activePin = PLOT_PINS.find((p) => p.id === active);

  return (
    <div className="site-plan" role="group" aria-label="Our three services on a site plan">
      <svg
        className="site-plan-grid"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2="100" />
        ))}
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 10} x2="100" y2={i * 10} />
        ))}
        <rect x="6" y="6" width="88" height="88" className="site-plan-bound" />
      </svg>

      {PLOT_PINS.map((pin) => (
        <button
          key={pin.id}
          className={`plot-pin ${active === pin.id ? 'is-active' : ''}`}
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
          onClick={() => setActive(pin.id)}
          aria-pressed={active === pin.id}
        >
          <span className="plot-pin-dot" />
          <span className="plot-pin-id">{pin.id}</span>
        </button>
      ))}

      <div className="site-plan-readout">
        <span className="readout-eyebrow">Plot {activePin.id}</span>
        <h3>{activePin.label}</h3>
        <p>{activePin.note}</p>
        <span className="readout-coord">{activePin.coord}</span>
      </div>

      <span className="site-plan-stamp" aria-hidden="true">
        <ShieldCheck size={14} strokeWidth={2} />
        Onile Ventures · Surveyed
      </span>
    </div>
  );
};

export default SitePlan;
