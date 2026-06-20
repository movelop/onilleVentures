import { MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">
            <MapPin size={18} strokeWidth={2.5} />
          </span>
          <span className="brand-name">Onile Ventures</span>
        </div>
        <p className="footer-note">
          Onile Ventures · Land acquisition, construction &amp; property sales
          in Lagos and Ogun State.
        </p>
        <p className="footer-copyright">
          © {new Date().getFullYear()} Onile Ventures. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
