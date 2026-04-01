import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const navigate = useNavigate();

  // 3D Animation inside the login box
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    // Particle system
    const particles = [];
    const particleCount = 50;
    
    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 1.5;
        this.speedY = (Math.random() - 0.5) * 1.5;
        this.color = `hsl(${Math.random() * 60 + 200}, 70%, 60%)`; // Blue/purple range
        this.alpha = Math.random() * 0.5 + 0.2;
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Bounce off edges
        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;
      }
      
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        ctx.fill();
      }
    }

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Connection lines
    const drawConnections = () => {
      ctx.strokeStyle = "#6C63FF";
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = 0.2;
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `hsl(${200 + distance * 0.3}, 70%, 60%)`;
            ctx.globalAlpha = 0.2 * (1 - distance / 100);
            ctx.stroke();
          }
        }
      }
    };

    // Mouse interaction
    let mouseX = 0, mouseY = 0;
    let mouseActive = false;
    
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      mouseActive = true;
    };

    const handleMouseLeave = () => {
      mouseActive = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Update and draw particles
      particles.forEach(particle => {
        particle.update();
        
        // Mouse repulsion
        if (mouseActive) {
          const dx = particle.x - mouseX;
          const dy = particle.y - mouseY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 80) {
            const angle = Math.atan2(dy, dx);
            const force = (80 - distance) / 80 * 2;
            particle.x += Math.cos(angle) * force;
            particle.y += Math.sin(angle) * force;
          }
        }
        
        particle.draw();
      });
      
      drawConnections();
      
      // Draw floating geometric shapes
      const time = Date.now() * 0.002;
      
      // Draw rotating hexagon
      ctx.save();
      ctx.translate(width * 0.3, height * 0.7);
      ctx.rotate(time * 0.5);
      ctx.beginPath();
      ctx.strokeStyle = "#6C63FF";
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.15;
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const x = Math.cos(angle) * 30;
        const y = Math.sin(angle) * 30;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
      
      // Draw rotating square
      ctx.save();
      ctx.translate(width * 0.7, height * 0.3);
      ctx.rotate(-time * 0.3);
      ctx.strokeStyle = "#4ECDC4";
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.15;
      ctx.strokeRect(-20, -20, 40, 40);
      ctx.restore();
      
      // Draw pulsing circles
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, 40 + Math.sin(time) * 10, 0, Math.PI * 2);
      ctx.strokeStyle = "#FF6B6B";
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.1;
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, 60 + Math.cos(time * 1.3) * 15, 0, Math.PI * 2);
      ctx.strokeStyle = "#6C63FF";
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.1;
      ctx.stroke();
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationRef.current);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        return;
      }

      // Save auth data
      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("admin", JSON.stringify(data.admin));

      // Redirect
      navigate("/admin/dashboard");
    } catch (err) {
      setError("Network error. Please check if backend is running.");
    } finally {
      setLoading(false);
    }
  };

  // Enhanced styles with animation overlay
  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#0a0a1a",
      background: "radial-gradient(circle at center, #1a1a3a 0%, #0a0a1a 100%)",
    },
    box: {
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      padding: "40px",
      borderRadius: "16px",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
      width: "350px",
      position: "relative",
      overflow: "hidden",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
    },
    canvas: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      zIndex: 0,
      pointerEvents: "none", // Allow clicking through to form
    },
    content: {
      position: "relative",
      zIndex: 1,
    },
    title: {
      textAlign: "center",
      marginBottom: "30px",
      color: "#333",
      fontSize: "24px",
      fontWeight: "600",
      textShadow: "0 2px 4px rgba(0,0,0,0.1)",
    },
    inputGroup: {
      marginBottom: "20px",
    },
    label: {
      display: "block",
      marginBottom: "5px",
      color: "#444",
      fontWeight: "500",
    },
    input: {
      width: "100%",
      padding: "12px",
      border: "1px solid rgba(0,0,0,0.1)",
      borderRadius: "8px",
      fontSize: "16px",
      boxSizing: "border-box",
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      transition: "all 0.3s ease",
      outline: "none",
    },
    inputFocus: {
      borderColor: "#6C63FF",
      boxShadow: "0 0 0 3px rgba(108, 99, 255, 0.1)",
    },
    error: {
      backgroundColor: "rgba(255, 235, 238, 0.9)",
      color: "#c62828",
      padding: "12px",
      borderRadius: "8px",
      marginBottom: "20px",
      textAlign: "center",
      border: "1px solid #ffcdd2",
      fontSize: "14px",
    },
    button: {
      width: "100%",
      padding: "12px",
      backgroundColor: "#6C63FF",
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "all 0.3s ease",
      position: "relative",
      overflow: "hidden",
    },
    buttonHover: {
      transform: "translateY(-2px)",
      boxShadow: "0 5px 15px rgba(108, 99, 255, 0.4)",
    },
    buttonDisabled: {
      backgroundColor: "#aaa",
      cursor: "not-allowed",
      transform: "none",
      boxShadow: "none",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <canvas
          ref={canvasRef}
          style={styles.canvas}
        />
        <div style={styles.content}>
          <h2 style={styles.title}>Admin Login</h2>

          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
                onFocus={(e) => {
                  e.target.style.borderColor = styles.inputFocus.borderColor;
                  e.target.style.boxShadow = styles.inputFocus.boxShadow;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "";
                  e.target.style.boxShadow = "";
                }}
                required
                placeholder="admin@siffrum.com"
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                onFocus={(e) => {
                  e.target.style.borderColor = styles.inputFocus.borderColor;
                  e.target.style.boxShadow = styles.inputFocus.boxShadow;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "";
                  e.target.style.boxShadow = "";
                }}
                required
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.button,
                ...(loading ? styles.buttonDisabled : {}),
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = styles.buttonHover.transform;
                  e.target.style.boxShadow = styles.buttonHover.boxShadow;
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "";
                e.target.style.boxShadow = "";
              }}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;