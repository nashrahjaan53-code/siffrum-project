import "./FlowSection.css";

function FlowSection() {
  return (
    <section className="flow-section">
      <div className="flow-container">

        <h2 className="flow-title">
          The Way We Build
        </h2>

        <p className="flow-subtitle">
          From idea to execution, we create experiences that feel powerful, fast, and futuristic.
        </p>

        <div className="flow-cards">

          <div className="flow-card">
            <span className="flow-number">01</span>
            <h3>Discover</h3>
            <p>Deep research into your vision, users, and business goals.</p>
          </div>

          <div className="flow-card">
            <span className="flow-number">02</span>
            <h3>Design</h3>
            <p>Sleek, modern, and immersive UI/UX crafted with precision.</p>
          </div>

          <div className="flow-card">
            <span className="flow-number">03</span>
            <h3>Build</h3>
            <p>High-performance, scalable, and clean code development.</p>
          </div>

          <div className="flow-card">
            <span className="flow-number">04</span>
            <h3>Launch</h3>
            <p>Optimized deployment with real-world performance testing.</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default FlowSection;
