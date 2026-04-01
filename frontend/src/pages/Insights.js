import { useEffect, useRef } from "react";
import "../styles/Insights.css";
import Insights3D from "../components/Insights3D";

function Insight() {
  const headingRef = useRef(null);

  // UPDATED DATA FOR YOUNG COMPANY
  const insightsData = {
    featured: {
      title: "Why Every Startup Needs 3D Design in 2024",
      category: "Startup Growth",
      excerpt: "We helped early-stage startups increase user retention by 180% using interactive 3D elements and immersive interfaces. Our data shows that modern users expect engaging experiences, and 3D design is no longer a luxury but a necessity for standing out.",
      readTime: "6 min read",
      date: "May 2024",
      stats: "3.8K views"
    },
    
    articles: [
      {
        id: 1,
        title: "Our First Year: Building a Design Studio",
        category: "Company Journey",
        excerpt: "From our first client to building a team of 15, here's how we grew 300% in our first year by focusing on immersive design and client collaboration.",
        readTime: "8 min read",
        date: "Apr 2024",
        icon: "🚀",
        color: "#9d4edd"
      },
      {
        id: 2,
        title: "The Rise of Interactive Portfolios",
        category: "Design Trends",
        excerpt: "How interactive portfolios increased client conversion rates by 220% for our startup clients in the past 12 months.",
        readTime: "7 min read",
        date: "Mar 2024",
        icon: "📈",
        color: "#ff6ec7"
      },
      {
        id: 3,
        title: "Startup Branding in 2024",
        category: "Brand Strategy",
        excerpt: "We analyzed 100+ successful startups from 2023 and found that dynamic, animated branding leads to 150% higher brand recall.",
        readTime: "5 min read",
        date: "Feb 2024",
        icon: "🎨",
        color: "#4cc9f0"
      }
    ],
    
    stats: [
      { value: 180, label: "User Retention Increase", suffix: "%" },
      { value: 45, label: "Projects in First Year", suffix: "+" },
      { value: 220, label: "Client Conversion Boost", suffix: "%" },
      { value: 100, label: "Satisfied Clients", suffix: "%" }
    ],
    
    trends: [
      "3D design increases engagement by 250%",
      "Interactive portfolios convert 3x better",
      "Startups with animated branding grow faster",
      "Micro-interactions boost user satisfaction by 80%"
    ],
    
    timeline: [
      {
        year: "2024",
        title: "Expansion Phase",
        description: "Growing team to 20+ designers & developers"
      },
      {
        year: "2023", 
        title: "Launch Year",
        description: "Founded with 5 team members, 15+ projects"
      },
      {
        year: "2022",
        title: "Concept & Research",
        description: "Market research & developing our unique approach"
      }
    ]
  };

  useEffect(() => {
    const text = "INSIGHTS & DATA";
    let i = 0;

    if (headingRef.current) {
      headingRef.current.textContent = "";
    }

    function type() {
      if (i < text.length && headingRef.current) {
        headingRef.current.textContent = text.slice(0, i + 1);
        i++;
        setTimeout(type, 100);
      }
    }

    setTimeout(type, 300);
  }, []);

  return (
    <>
      <Insights3D />
      <section className="insights-section">
        
        {/* HEADER */}
        <div className="insights-header">
          <h1 ref={headingRef} className="insights-title"></h1>
          <div className="insights-underline">
            <span className="dot"></span>
            <span className="line"></span>
            <span className="dot"></span>
            <span className="line"></span>
            <span className="dot"></span>
          </div>
          <p className="insights-tagline">
            Data-driven insights from our journey building immersive experiences for forward-thinking startups.
          </p>
        </div>

        {/* MAIN CONTENT GRID - FIXED EMPTY SPACE */}
        <div className="insights-content">
          
          {/* FEATURED INSIGHT - MORE CONTENT */}
          <div className="featured-insight">
            <div className="featured-badge">Featured Research</div>
            <h3>{insightsData.featured.title}</h3>
            
            <div className="featured-meta">
              <span className="category-tag">{insightsData.featured.category}</span>
              <span>•</span>
              <span>{insightsData.featured.readTime}</span>
              <span>•</span>
              <span>{insightsData.featured.date}</span>
              <span>•</span>
              <span className="view-count">🔥 {insightsData.featured.stats}</span>
            </div>
            
            <p className="featured-excerpt">{insightsData.featured.excerpt}</p>
            
            <div className="featured-stats">
              <div className="stat-highlight">
                <div className="stat-number">180%</div>
                <div className="stat-desc">Increase in user retention</div>
              </div>
              <div className="stat-highlight">
                <div className="stat-number">3.2x</div>
                <div className="stat-desc">Faster engagement time</div>
              </div>
              <div className="stat-highlight">
                <div className="stat-number">65%</div>
                <div className="stat-desc">Reduction in bounce rates</div>
              </div>
            </div>
            
            <div className="featured-cta">
              <button className="read-full-btn">
                Read Full Research <span className="arrow">⟶</span>
              </button>
              <button className="download-btn">
                📄 Download Report
              </button>
            </div>
          </div>

          {/* STATS DASHBOARD */}
          <div className="stats-card">
            <h4>Our First Year Metrics</h4>
            <div className="stats-dashboard">
              <div className="stats-grid">
                {insightsData.stats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <div className="stat-number">
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="trends-list">
              <h5>Key Findings 2023-2024</h5>
              <ul>
                {insightsData.trends.map((trend, index) => (
                  <li key={index}>
                    <span className="trend-bullet">✨</span>
                    {trend}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* TIMELINE */}
       </div>

      

        {/* ARTICLES GRID */}
        <div className="articles-section">
          <h2 className="articles-title">Latest Research & Case Studies</h2>
          <p className="articles-subtitle">Deep dives into design, technology, and startup growth</p>
          <div className="articles-grid">
            {insightsData.articles.map((article) => (
              <div key={article.id} className="article-card">
                <div 
                  className="article-icon"
                  style={{ backgroundColor: `${article.color}20` }}
                >
                  <span>{article.icon}</span>
                </div>
                <div className="article-content">
                  <div className="article-header">
                    <span className="article-category">{article.category}</span>
                    <span className="article-date">{article.date}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  <div className="article-footer">
                    <span>⏱️ {article.readTime}</span>
                    <button className="article-read-btn">
                      Read More <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CALL TO ACTION */}
        <div className="insights-cta">
          <div className="cta-content">
            <h3>Get Our Latest Research</h3>
            <p>Join 500+ founders and designers receiving our monthly insights on immersive design and startup growth.</p>
            <div className="cta-actions">
              <button className="cta-btn primary">
                📧 Subscribe to Newsletter
              </button>
              <button className="cta-btn secondary">
                📥 Download Insights Pack
              </button>
            </div>
            <div className="cta-stats">
              <div className="cta-stat">
                <div className="cta-number">500+</div>
                <div className="cta-label">Subscribers</div>
              </div>
              <div className="cta-stat">
                <div className="cta-number">92%</div>
                <div className="cta-label">Open Rate</div>
              </div>
              <div className="cta-stat">
                <div className="cta-number">Weekly</div>
                <div className="cta-label">Updates</div>
              </div>
            </div>
          </div>
        </div>

      </section>
    </>
  );
}

export default Insight;