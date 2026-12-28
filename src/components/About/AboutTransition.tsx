import { useScrollReveal } from '../../hooks/useScrollReveal';
import './About.css';

export function AboutTransition() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section
      className="about-transition"
      aria-labelledby="about-transition-heading"
    >
      <div ref={ref} className="about-transition__inner reveal">
        <h2
          id="about-transition-heading"
          className="about-transition__headline reveal-stagger"
        >
          <span className="about-transition__headline-lead">Structured mind. </span>
          <span className="about-transition__headline-accent">Curious soul.</span>
        </h2>
      </div>
    </section>
  );
}
