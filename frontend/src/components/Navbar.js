import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // --------- SCROLL FUNCTION ----------
  const handleScroll = (sectionId) => {
    closeMenu();

    if (location.pathname !== "/") {
      navigate("/#" + sectionId);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };
  // -----------------------------------

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleScrollEffect = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScrollEffect);
    return () => window.removeEventListener("scroll", handleScrollEffect);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = !isMenuOpen ? "hidden" : "auto";
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = "auto";
  };

  // ✅ CONTACT FIXED HERE
  const navItems = [
    { name: "Home", type: "scroll", id: "home" },
    { name: "About", path: "/about", type: "route" },
    { name: "Industries", path: "/industries", type: "route" },
    { name: "Projects", path: "/projects", type: "route" },
    { name: "Insights", path: "/insights", type: "route" },
    { name: "Careers", path: "/careers", type: "route" },
    { name: "Contact", path: "/contact", type: "route" } // ✅ FIX
  ];

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""} ${isMenuOpen ? "menu-open" : ""}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <Link to="/" onClick={closeMenu}>
            Siffrum
          </Link>
        </div>

        {/* Hamburger */}
        {isMobile && (
          <button
            className={`hamburger-menu ${isMenuOpen ? "open" : ""}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        )}

        {/* Links */}
        <ul className={`navbar-menu ${isMenuOpen ? "active" : ""} ${isMobile ? "mobile" : ""}`}>
          {navItems.map((item) => (
            <li key={item.name} className="navbar-item">
              {item.type === "scroll" ? (
                <Link
                  to={`/#${item.id}`}
                  className="navbar-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScroll(item.id);
                  }}
                >
                  {item.name}
                </Link>
              ) : (
                <Link to={item.path} className="navbar-link" onClick={closeMenu}>
                  {item.name}
                </Link>
              )}
            </li>
          ))}

          {isMobile && (
            <li className="navbar-item mobile-button">
              <Link to="/booking" className="navbar-button" onClick={closeMenu}>
                Book Now
              </Link>
            </li>
          )}
        </ul>

        {!isMobile && (
          <div className="navbar-cta">
            <Link to="/booking" className="navbar-button">
              Book Now
            </Link>
          </div>
        )}
      </div>

      {isMobile && isMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMenu}></div>
      )}
    </nav>
  );
}

export default Navbar;
