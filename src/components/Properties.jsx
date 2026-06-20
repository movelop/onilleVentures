import { ArrowUpRight, MapPinned } from 'lucide-react';

const PROPERTIES = [
  {
    tag: 'Land',
    title: 'Serviced plots, Ibeju-Lekki',
    location: 'Ibeju-Lekki, Lagos',
    price: '₦8,500,000',
    unit: 'per plot (600 sqm)',
    detail: 'Dry land, fenced estate, Governor\'s Consent in progress',
  },
  {
    tag: 'Build',
    title: '4-Bedroom Duplex (Shell)',
    location: 'Sango-Ota, Ogun State',
    price: '₦45,000,000',
    unit: 'shell complete',
    detail: 'Carcass stage — finishing available on request',
  },
  {
    tag: 'Resale',
    title: '3-Bedroom Bungalow',
    location: 'Atan-Ota, Ogun State',
    price: '₦32,000,000',
    unit: 'fully finished',
    detail: 'C of O available, vacant possession',
  },
];

const Properties = () => {
  return (
    <section id="properties" className="properties">
      <div className="section-head row">
        <div>
          <span className="eyebrow">Current listings</span>
          <h2>A few plots from the register</h2>
        </div>
        <a href="#contact" className="link-arrow">
          Request full portfolio <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="properties-grid">
        {PROPERTIES.map((p) => (
          <article key={p.title} className="property-card">
            <div className="property-media" aria-hidden="true">
              <span className="property-tag">{p.tag}</span>
            </div>
            <div className="property-body">
              <h3>{p.title}</h3>
              <p className="property-location"><MapPinned size={14} /> {p.location}</p>
              <p className="property-detail">{p.detail}</p>
              <div className="property-price">
                <strong>{p.price}</strong>
                <span>{p.unit}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Properties;
