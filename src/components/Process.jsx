const PROCESS_STEPS = [
  {
    stage: 'File 01',
    title: 'Consultation & brief',
    desc: 'We sit with you — in person or on a call — to understand your budget, location preference, and whether you\'re buying, building, or selling.',
  },
  {
    stage: 'File 02',
    title: 'Search & verification',
    desc: 'Our team conducts a search at the land registry, confirms ownership history, and inspects the site physically before recommending it.',
  },
  {
    stage: 'File 03',
    title: 'Documentation & transfer',
    desc: 'Sale agreements, Deed of Assignment, and registration are handled by us, with copies kept on file for you.',
  },
  {
    stage: 'File 04',
    title: 'Handover',
    desc: 'You receive your title documents, survey plan, and (where applicable) keys — with a walkthrough of everything in the file.',
  },
];

const Process = () => {
  return (
    <section id="process" className="process">
      <div className="section-head">
        <span className="eyebrow">How it works</span>
        <h2>A paper trail you can hand to your lawyer</h2>
        <p className="section-lead">
          Every transaction is run like a government file — because that's
          where our director spent thirty years. Nothing leaves our office
          undocumented.
        </p>
      </div>
      <ol className="process-list">
        {PROCESS_STEPS.map((step) => (
          <li key={step.stage} className="process-item">
            <span className="process-stage">{step.stage}</span>
            <div className="process-body">
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Process;
