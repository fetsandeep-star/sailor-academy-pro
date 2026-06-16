function WhyChoose() {
  return (
    <section className="why">
      <div className="section-heading">
        <span className="eyebrow">WHAT MAKES US DIFFERENT</span>
        <h2>Why students choose Sailor Academy</h2>
        <p className="section-subtitle">
          A practical, exam-focused roadmap with mentorship from maritime
          professionals and sponsorship-ready guidance.
        </p>
      </div>

      <div className="why-boxes">
        <div className="why-box">
          <div className="why-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 2L3 7v6c0 4 5 8 9 9 4-1 9-5 9-9V7l-9-5z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M12 12l-3 2 3 2 3-2-3-2z" fill="currentColor" />
            </svg>
          </div>
          <h2>Expert Mentors</h2>
          <p>
            Guidance from registered officers and trainers with sea experience.
          </p>
        </div>

        <div className="why-box">
          <div className="why-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M5 13l4 4L19 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
          <h2>Placement Support</h2>
          <p>
            Interview coaching, sponsor selection help, and document readiness.
          </p>
        </div>

        <div className="why-box">
          <div className="why-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 6h16M8 12h8M10 18h4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h2>Real Training</h2>
          <p>
            Live classes, mock tests and practical IMUCET strategy with
            mentorship.
          </p>
        </div>

        <div className="why-box">
          <div className="why-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle
                cx="12"
                cy="12"
                r="8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M12 8v4l2 2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h2>Affordable Fees</h2>
          <p>
            Focused packages built to deliver value for every aspiring cadet.
          </p>
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
