/** Slow blue and amber glow behind every section, taken from the company profile. Decorative only. */
const LiveBackground = () => (
  <div className="live-background" aria-hidden="true">
    <span className="live-glow live-glow-blue" />
    <span className="live-glow live-glow-amber" />
    <span className="live-glow live-glow-deep" />
  </div>
);

export default LiveBackground;
