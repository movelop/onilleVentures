import { Phone, Mail, MapPinned, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    interest: 'land',
    message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const interestLabels = {
      land: 'Buying land',
      build: 'Building on my land',
      'buy-property': 'Buying a finished property',
      sell: 'Selling through Onile Ventures',
    };

    const subject = `New enquiry from ${form.name}`;
    const body = `Name: ${form.name}
Phone: ${form.phone}
Interest: ${interestLabels[form.interest]}

Message:
${form.message}`;

    window.location.href = `mailto:barmilitary1@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <div className="contact-copy">
          <span className="eyebrow">Get in touch</span>
          <h2>Tell us what you're looking for</h2>
          <p>
            Whether it's a plot to start building on, a finished home, or you
            need someone to manage construction on land you already own —
            reach out and we'll schedule a site visit.
          </p>
          <div className="contact-list">
            <a href="tel:+2348000000000" className="contact-item">
              <Phone size={18} /> +234 803 344 0162
            </a>
            <a href="mailto:info@onileventures.ng" className="contact-item">
              <Mail size={18} /> info@onileventures.ng
            </a>
            <span className="contact-item">
              <MapPinned size={18} /> Benja, Ota, Ogun State, Nigeria
            </span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="phone">Phone number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="080..."
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="interest">I'm interested in</label>
            <select
              id="interest"
              name="interest"
              value={form.interest}
              onChange={handleChange}
            >
              <option value="land">Buying land</option>
              <option value="build">Building on my land</option>
              <option value="buy-property">Buying a finished property</option>
              <option value="sell">Selling through Onile Ventures</option>
            </select>
          </div>
          <div className="form-row">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="3"
              placeholder="Tell us about your budget and preferred location"
              value={form.message}
              onChange={handleChange}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Send enquiry <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;