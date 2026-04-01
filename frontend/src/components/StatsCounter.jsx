import { useEffect, useRef } from 'react';

function StatsCounter({ stats }) {
  const counterRefs = useRef([]);

  useEffect(() => {
    const observers = [];

    counterRefs.current.forEach((counter, index) => {
      if (!counter || !stats[index]) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = stats[index].value;
              const duration = 2000; // 2 seconds
              const suffix = stats[index].suffix;
              
              let start = 0;
              const increment = target / (duration / 16);
              
              const timer = setInterval(() => {
                start += increment;
                if (start >= target) {
                  counter.textContent = target + suffix;
                  clearInterval(timer);
                } else {
                  counter.textContent = Math.floor(start) + suffix;
                }
              }, 16);

              observer.unobserve(counter);
            }
          });
        },
        { threshold: 0.5 }
      );

      observer.observe(counter);
      observers.push(observer);
    });

    return () => {
      observers.forEach(observer => observer.disconnect());
    };
  }, [stats]);

  return (
    <div className="stats-grid">
      {stats.map((stat, index) => (
        <div key={index} className="stat-item">
          <div 
            ref={el => counterRefs.current[index] = el}
            className="stat-number"
          >
            0{stat.suffix}
          </div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}

export default StatsCounter;