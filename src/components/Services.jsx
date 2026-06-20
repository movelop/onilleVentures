import { MapPin, Hammer, KeyRound } from 'lucide-react';

const SERVICES = [
  {
    icon: MapPin,
    title: 'Land Acquisition',
    desc: 'We identify, vet, and acquire land on your behalf — checking survey plans, Governor\'s Consent, and Certificate of Occupancy before any money changes hands.',
  },
  {
    icon: Hammer,
    title: 'Construction & Build',
    desc: 'From foundation to finishing, our site team manages contractors, materials, and timelines so you get a building that matches the drawing.',
  },
  {
    icon: KeyRound,
    title: 'Sales & Lettings',
    desc: 'Ready houses, serviced plots, and rental units across our portfolio — with transparent pricing and direct access to the title documents.',
  },
];

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="section-head">
        <span className="eyebrow">What we do</span>
        <h2>Three services, one accountable team</h2>
      </div>
      <div className="services-grid">
        {SERVICES.map(({ icon: Icon, title, desc }) => (
          <article key={title} className="service-card">
            <span className="service-icon"><Icon size={22} strokeWidth={1.8} /></span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
