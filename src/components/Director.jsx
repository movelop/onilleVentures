const Director = () => {
  return (
    <section id="director" className="director">
      <div className="director-inner">
        <div className="director-portrait" aria-hidden="true">
          <div className="portrait-frame">
            <span className="portrait-initials">SA</span>
          </div>
          <span className="portrait-caption">Office of the Director</span>
        </div>
        <div className="director-copy">
          <span className="eyebrow">Director</span>
          <h2>Comrade Sunday Adeogun</h2>
          <p className="director-role">
            Director, Onile Ventures · Retired, Federal Ministry of Works
          </p>
          <p>
            After three decades supervising public infrastructure projects
            with the Federal Ministry of Works, Comrade Sunday Adeogun brought
            that same discipline, site inspections, proper documentation,
            and contractor accountability into private real estate.
          </p>
          <p>
            Onile Ventures was founded on one rule he carried over from the
            civil service: a file is not closed until every document in it is
            correct. That's the standard every acquisition, build, and sale
            is held to.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Director;
