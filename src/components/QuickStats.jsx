import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 7, label: 'Projects highlighted' },
  { value: 5, label: 'Experience & community roles' },
  { value: 2, label: 'Certifications' },
  { value: 35, label: 'Technical skills listed' },
];

function QuickStats() {
  const statsRef = useRef(null);
  const [values, setValues] = useState(stats.map(() => 0));

  useEffect(() => {
    const showFinalValues = () => setValues(stats.map(({ value }) => value));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      showFinalValues();
      return undefined;
    }

    let frameId = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      const startTime = performance.now();
      const duration = 850;
      const animate = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - ((1 - progress) ** 3);
        setValues(stats.map(({ value }) => Math.round(value * easedProgress)));
        if (progress < 1) frameId = window.requestAnimationFrame(animate);
      };

      frameId = window.requestAnimationFrame(animate);
    }, { threshold: 0.35 });

    if (statsRef.current) observer.observe(statsRef.current);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section className="quick-stats" aria-label="Portfolio at a glance">
      <div className="quick-stats-grid container" ref={statsRef}>
        {stats.map(({ value, label }, index) => (
          <article className="stat-card reveal" key={label}>
            <span className="stat-index">0{index + 1}</span>
            <p className="stat-value" aria-hidden="true">{values[index]}</p>
            <span className="sr-only">{value} {label}</span>
            <p className="stat-label">{label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default QuickStats;
