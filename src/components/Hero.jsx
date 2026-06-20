import { ArrowRight } from 'lucide-react';
import SitePlan from './SitePlan.jsx';

const Hero = () => {
  return (
    <section id="top" className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">Acquire · Build · Sell</span>
          <h1>
            Every plot we sell you, we'd put our <em>own name</em> on.
          </h1>
          <p className="hero-lead">
            Onile Ventures helps families and investors acquire genuine land,
            build to specification, and sell or let finished properties across
            Lagos and Ogun State — with documentation done the right way,
            the first time.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Book a site inspection <ArrowRight size={16} />
            </a>
            <a href="#properties" className="btn btn-ghost">
              View current listings
            </a>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>120+</dt>
              <dd>Plots acquired for clients</dd>
            </div>
            <div>
              <dt>30+</dt>
              <dd>Years in public infrastructure</dd>
            </div>
            <div>
              <dt>100%</dt>
              <dd>Title-verified transactions</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual">
          <SitePlan />
        </div>
      </div>
    </section>
  );
};

export default Hero;
