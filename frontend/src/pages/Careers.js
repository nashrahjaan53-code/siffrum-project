import { useState, useEffect } from "react";
import "../styles/Careers.css";
import Careers3D from "../components/Careers3D";

function Careers() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    currentCompany: "",
    currentTitle: "",
    experience: "",
    interestReason: ""
  });
  const [applications, setApplications] = useState(() => {
    // Load applications from localStorage
    const saved = localStorage.getItem("jobApplications");
    return saved ? JSON.parse(saved) : [];
  });
  const [vacancyNotifications, setVacancyNotifications] = useState(() => {
    // Load notifications from localStorage
    const saved = localStorage.getItem("vacancyNotifications");
    return saved ? JSON.parse(saved) : [];
  });
  const [isUploading, setIsUploading] = useState(false);

  // 8 Job positions with vacancy status
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      type: "Full-Time",
      location: "Remote",
      salary: "$120-160k",
      description: "Build interactive UIs with React and modern web technologies.",
      requirements: ["React", "TypeScript", "Three.js", "CSS", "Animation"],
      vacancies: 3,
      applicants: 42,
      urgent: true,
      category: "Engineering"
    },
    {
      id: 2,
      title: "Backend Engineer",
      type: "Full-Time",
      location: "Hybrid",
      salary: "$130-170k",
      description: "Develop scalable APIs and infrastructure.",
      requirements: ["Node.js", "AWS", "PostgreSQL", "Docker", "Redis"],
      vacancies: 2,
      applicants: 28,
      urgent: true,
      category: "Engineering"
    },
    {
      id: 3,
      title: "UX/UI Designer",
      type: "Full-Time",
      location: "Remote",
      salary: "$100-140k",
      description: "Design beautiful and intuitive user interfaces.",
      requirements: ["Figma", "User Research", "Prototyping", "Design Systems"],
      vacancies: 1,
      applicants: 35,
      urgent: false,
      category: "Design"
    },
    {
      id: 4,
      title: "DevOps Engineer",
      type: "Full-Time",
      location: "Remote",
      salary: "$110-150k",
      description: "Build and maintain CI/CD pipelines and infrastructure.",
      requirements: ["Kubernetes", "AWS", "Terraform", "GitLab CI"],
      vacancies: 0,
      applicants: 18,
      urgent: false,
      category: "Engineering"
    },
    {
      id: 5,
      title: "3D Web Artist",
      type: "Contract",
      location: "Remote",
      salary: "$90-130k",
      description: "Create immersive 3D experiences and visual effects.",
      requirements: ["Three.js", "Blender", "WebGL", "GLSL"],
      vacancies: 2,
      applicants: 15,
      urgent: true,
      category: "Creative"
    },
    {
      id: 6,
      title: "Product Manager",
      type: "Full-Time",
      location: "Hybrid",
      salary: "$140-180k",
      description: "Lead product strategy and roadmap for digital products.",
      requirements: ["Product Strategy", "Agile", "User Stories", "Market Research"],
      vacancies: 1,
      applicants: 52,
      urgent: true,
      category: "Management"
    },
    {
      id: 7,
      title: "QA Engineer",
      type: "Full-Time",
      location: "Remote",
      salary: "$90-120k",
      description: "Ensure product quality through automated and manual testing.",
      requirements: ["Cypress", "Jest", "Selenium", "Test Planning"],
      vacancies: 3,
      applicants: 22,
      urgent: false,
      category: "Engineering"
    },
    {
      id: 8,
      title: "Content Strategist",
      type: "Full-Time",
      location: "Remote",
      salary: "$80-110k",
      description: "Create compelling content for digital products and marketing.",
      requirements: ["Content Writing", "SEO", "Copywriting", "Social Media"],
      vacancies: 2,
      applicants: 19,
      urgent: false,
      category: "Marketing"
    }
  ]);

  // Sort jobs: vacancies first, then urgent, then by applicants
  const sortedJobs = [...jobs].sort((a, b) => {
    if (a.vacancies === 0 && b.vacancies > 0) return 1;
    if (a.vacancies > 0 && b.vacancies === 0) return -1;
    if (a.urgent && !b.urgent) return -1;
    if (!a.urgent && b.urgent) return 1;
    return b.applicants - a.applicants;
  });

  // Check for vacancy notifications
  useEffect(() => {
    const checkVacancies = () => {
      const newNotifications = [];
      const appliedJobs = applications.map(app => app.jobId);
      
      jobs.forEach(job => {
        // If user applied before and now there are vacancies
        if (appliedJobs.includes(job.id) && job.vacancies > 0) {
          const previousApp = applications.find(app => app.jobId === job.id);
          if (previousApp && previousApp.status === "position_filled") {
            newNotifications.push({
              jobId: job.id,
              jobTitle: job.title,
              message: `New vacancies available for ${job.title}! Apply again.`,
              timestamp: new Date().toISOString()
            });
          }
        }
      });
      
      if (newNotifications.length > 0) {
        const updatedNotifications = [...newNotifications, ...vacancyNotifications];
        setVacancyNotifications(updatedNotifications);
        // Save to localStorage
        localStorage.setItem("vacancyNotifications", JSON.stringify(updatedNotifications));
      }
    };
    
    checkVacancies();
  }, [jobs, applications]);

  // Parse resume and auto-fill form
  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // Validate file type
    if (!file.type.includes('pdf')) {
      alert('Please upload a PDF file');
      return;
    }
    
    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }
    
    setResume(file);
    setIsUploading(true);
    
    // Send to backend for parsing
    const formData = new FormData();
    formData.append("resume", file);
    
    try {
      console.log("Uploading resume...");
      const response = await fetch("http://localhost:5000/api/parse-resume", {
        method: "POST",
        body: formData
      });
      
      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        // Auto-fill form with parsed data
        setUserData(prev => ({
          ...prev,
          name: result.name || "",
          email: result.email || "",
          phone: result.phone || "",
          currentCompany: result.currentCompany || "",
          currentTitle: result.currentTitle || "",
          experience: result.experience || ""
        }));
        
        console.log("Resume parsed successfully:", result);
        
        // Show success message with extracted info
        const extractedFields = [];
        if (result.name) extractedFields.push("name");
        if (result.email) extractedFields.push("email");
        if (result.phone) extractedFields.push("phone");
        if (result.currentCompany) extractedFields.push("current company");
        if (result.currentTitle) extractedFields.push("current title");
        
        if (extractedFields.length > 0) {
          alert(`Resume parsed successfully! Extracted: ${extractedFields.join(', ')}`);
        }
      } else {
        alert(`Resume parsing failed: ${result.error || "Unknown error"}\n\nPlease enter your details manually.`);
      }
      
    } catch (error) {
      console.error("Error parsing resume:", error);
      alert(`Error parsing resume: ${error.message}\n\nPlease enter your details manually.`);
    } finally {
      setIsUploading(false);
    }
  };

  // Handle form submission
  const handleSubmitApplication = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!userData.name || !userData.email || !userData.phone || !userData.experience || !userData.interestReason) {
      alert("Please fill in all required fields (marked with *)");
      return;
    }
    
    // Make sure this matches what backend expects
    const applicationData = {
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      experience: userData.experience,
      currentCompany: userData.currentCompany,
      currentTitle: userData.currentTitle,
      interestReason: userData.interestReason,
      resumeFile: resume ? resume.name : "manual_entry.pdf",
      status: "submitted",
      appliedAt: new Date().toISOString()
    };
    
    console.log("📤 Sending application data:", applicationData);
    
    try {
      // Send to backend
      const response = await fetch("http://localhost:5000/api/apply", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(applicationData)
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        // Update local state
        const newApplications = [...applications, applicationData];
        setApplications(newApplications);
        localStorage.setItem("jobApplications", JSON.stringify(newApplications));
        
        // Update job applicants count
        setJobs(prevJobs => 
          prevJobs.map(job => 
            job.id === selectedJob.id 
              ? { ...job, applicants: job.applicants + 1 } 
              : job
          )
        );
        
        // Show success message
        alert("Application submitted successfully! We'll notify you about vacancies.");
        
        // Close modal and reset
        setSelectedJob(null);
        setResume(null);
        setUserData({
          name: "",
          email: "",
          phone: "",
          currentCompany: "",
          currentTitle: "",
          experience: "",
          interestReason: ""
        });
      } else {
        alert(`Error: ${result.error || "Failed to submit application"}`);
      }
      
    } catch (error) {
      console.error("Error:", error);
      alert("Network error. Please check your connection and try again.");
    }
  };

  // Handle input changes
  const handleInputChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    });
  };

  // Remove notification
  const removeNotification = (index) => {
    const newNotifications = [...vacancyNotifications];
    newNotifications.splice(index, 1);
    setVacancyNotifications(newNotifications);
    localStorage.setItem("vacancyNotifications", JSON.stringify(newNotifications));
  };

  // Clear all notifications
  const clearAllNotifications = () => {
    setVacancyNotifications([]);
    localStorage.removeItem("vacancyNotifications");
  };

  return (
    <section className="careers-section">
      {/* 3D Background */}
      <Careers3D />

      {/* Notifications */}
      {vacancyNotifications.length > 0 && (
        <div className="vacancy-notifications">
          <div className="notifications-header">
            <h3>Vacancy Alerts! 🔔</h3>
            <button 
              className="clear-all-btn"
              onClick={clearAllNotifications}
            >
              Clear All
            </button>
          </div>
          {vacancyNotifications.map((notification, index) => (
            <div key={index} className="notification-card">
              <div className="notification-content">
                <p className="notification-message">{notification.message}</p>
                <small className="notification-time">
                  {new Date(notification.timestamp).toLocaleDateString()}
                </small>
              </div>
              <div className="notification-actions">
                <button 
                  className="apply-again-btn"
                  onClick={() => {
                    const job = jobs.find(j => j.id === notification.jobId);
                    if (job) setSelectedJob(job);
                    removeNotification(index);
                  }}
                >
                  Apply Now
                </button>
                <button 
                  className="dismiss-btn"
                  onClick={() => removeNotification(index)}
                >
                  Dismiss
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="careers-content">
        <h1 className="careers-title">CAREERS</h1>
        <p className="careers-subtitle">
          Join our team of innovators building the future of digital experiences.
        </p>

        <div className="jobs-grid">
          {sortedJobs.map((job) => (
            <div
              key={job.id}
              className={`job-card ${job.vacancies === 0 ? 'no-vacancy' : ''} ${job.urgent ? 'urgent' : ''}`}
              onClick={() => job.vacancies > 0 && setSelectedJob(job)}
            >
              {job.urgent && (
                <div className="urgent-badge">URGENT HIRING</div>
              )}
              
              <div className="job-header">
                <h3>{job.title}</h3>
                <span className="job-category">{job.category}</span>
              </div>
              
              <div className="job-meta">
                <span className="job-tag">{job.type} • {job.location}</span>
                <span className="job-salary">{job.salary}</span>
              </div>
              
              <p className="job-description">{job.description}</p>
              
              <div className="vacancy-info">
                <span className={`vacancy-status ${job.vacancies === 0 ? 'filled' : 'available'}`}>
                  {job.vacancies === 0 ? 'Position Filled' : `${job.vacancies} Vacancy${job.vacancies > 1 ? 'ies' : ''} Available`}
                </span>
                <span className="applicant-count">{job.applicants} Applicants</span>
              </div>
              
              <div className="requirements">
                {job.requirements.map((req, idx) => (
                  <span key={idx} className="requirement-tag">{req}</span>
                ))}
              </div>
              
              <button 
                className={`apply-btn ${job.vacancies === 0 ? 'disabled' : ''}`}
                disabled={job.vacancies === 0}
                onClick={(e) => {
                  e.stopPropagation();
                  if (job.vacancies > 0) setSelectedJob(job);
                }}
              >
                {job.vacancies === 0 ? 'No Vacancy' : 'Apply Now'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      {selectedJob && selectedJob.vacancies > 0 && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Apply for {selectedJob.title}</h2>
              <div className="vacancy-badge">
                {selectedJob.vacancies} position{selectedJob.vacancies > 1 ? 's' : ''} available
              </div>
              <button 
                className="close-modal-btn"
                onClick={() => {
                  setSelectedJob(null);
                  setResume(null);
                  setUserData({
                    name: "",
                    email: "",
                    phone: "",
                    currentCompany: "",
                    currentTitle: "",
                    experience: "",
                    interestReason: ""
                  });
                }}
              >
                ×
              </button>
            </div>

            {!resume ? (
              <div className="upload-section">
                <p className="upload-text">
                  Upload your resume to auto-fill the application
                </p>
                <p className="upload-hint">
                  We'll extract your details automatically from the resume (PDF only, max 5MB)
                </p>
                <div className="upload-container">
                  <label className="file-upload-label">
                    <input
                      type="file"
                      accept=".pdf"
                      className="resume-input"
                      onChange={handleResumeUpload}
                    />
                    <span className="upload-button">
                      {isUploading ? 'Processing...' : 'Choose PDF Resume'}
                    </span>
                  </label>
                  {isUploading && <div className="uploading-spinner">⏳</div>}
                </div>
                <button 
                  className="skip-upload-btn"
                  onClick={() => setResume({ name: "manual_entry.pdf" })}
                >
                  Skip auto-fill & enter manually
                </button>
              </div>
            ) : (
              <form className="application-form" onSubmit={handleSubmitApplication}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input 
                      type="text" 
                      name="name"
                      value={userData.name}
                      onChange={handleInputChange}
                      required 
                      placeholder="Adam Smith"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input 
                      type="email" 
                      name="email"
                      value={userData.email}
                      onChange={handleInputChange}
                      required 
                      placeholder="adam@example.com"
                    />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={userData.phone}
                      onChange={handleInputChange}
                      required 
                      placeholder="+91 (123) 456-7890"
                    />
                  </div>
                  <div className="form-group">
                    <label>Years of Experience *</label>
                    <select 
                      name="experience"
                      value={userData.experience}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select experience</option>
                      <option value="0-1">0-1 year</option>
                      <option value="1-3">1-3 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="5+">5+ years</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Current Company (Optional)</label>
                    <input 
                      type="text" 
                      name="currentCompany"
                      value={userData.currentCompany}
                      onChange={handleInputChange}
                      placeholder="Current company name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Current Title (Optional)</label>
                    <input 
                      type="text" 
                      name="currentTitle"
                      value={userData.currentTitle}
                      onChange={handleInputChange}
                      placeholder="Your current job title"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Why are you interested in this role? *</label>
                  <textarea 
                    name="interestReason"
                    value={userData.interestReason}
                    onChange={handleInputChange}
                    rows="4"
                    required 
                    placeholder="Tell us why you're a great fit for this position..."
                  />
                </div>
                
                <div className="resume-info">
                  <div className="resume-details">
                    <span className="resume-name">Resume uploaded: {resume.name}</span>
                    {resume.name !== "manual_entry.pdf" && (
                      <small className="resume-size">
                        {(resume.size / 1024 / 1024).toFixed(2)} MB
                      </small>
                    )}
                  </div>
                  <button 
                    type="button" 
                    className="change-resume-btn"
                    onClick={() => {
                      setResume(null);
                      setUserData({
                        name: "",
                        email: "",
                        phone: "",
                        currentCompany: "",
                        currentTitle: "",
                        experience: "",
                        interestReason: ""
                      });
                    }}
                  >
                    Change Resume
                  </button>
                </div>
                
                <button type="submit" className="submit-btn">
                  Submit Application
                </button>
              </form>
            )}

            <div className="modal-footer">
              <p className="privacy-note">
                Your information is secure. We'll notify you when similar positions become available.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


export default Careers;