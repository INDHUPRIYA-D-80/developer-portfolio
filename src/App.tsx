import { useState } from 'react';
function App() {
  const [showProjectDetails, setShowProjectDetails] = useState(false);

  return (
    <main className="portfolio">
      <nav className="navbar">
        <a className="logo" href="#">INDHU<span>.</span></a>

        <div className="nav-links">
  <a href="#about">About</a>
  <a href="#skills">Skills</a>
  <a href="#experience">Experience</a>
  <a href="#projects">Projects</a>
  <a href="#education">Education</a>
</div>

        <a href="#contact" className="nav-cta">Let's Connect ↗</a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">
            <span className="status-dot"></span>
            APP DEVELOPMENT · WORKFLOW AUTOMATION
          </p>

          <h1>
            Building<br />
            <span>digital</span> solutions<span className="blue-dot">.</span>
          </h1>

          <h2>Hi, I'm Indhu Priya — Appian Developer.</h2>

          <p className="intro">
            I create business applications and workflow solutions
            that turn complex processes into simpler experiences.
            Passionate about building meaningful digital solutions.
          </p>

          
<div className="hero-actions">
  <a href="#projects" className="primary-btn">
    Explore My Work <span>↗</span>
  </a>

  <a href="#about" className="text-btn">
    Discover my journey →
  </a>

  <a
    href="/IndhuPriya_Resume.pdf"
    className="text-btn"
    download="IndhuPriya_Resume.pdf"
  >
    Download Resume ↓
  </a>
</div>

          <div className="hero-stats">
            <div>
              <strong>1.2<span>+</span></strong>
              <small>Years of experience</small>
            </div>
            <div>
              <strong>ACD<span>100</span></strong>
              <small>Appian certification</small>
            </div>
            <div>
              <strong>BE</strong>
              <small>Electronics & Communication</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-grid"></div>
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          {/* <div className="orb">
            <div className="orb-inner"></div>
          </div> */}
          <div className="profile-photo-frame">
  <img
    src="/profile.png"
    alt="Indhu Priya — Appian Developer"
    className="profile-photo"
  />
</div>
          <div className="floating-tag tag-top">
            <span>✳</span> BUILD · AUTOMATE · IMPROVE
          </div>
          <div className="floating-tag tag-bottom">
            <span className="status-dot"></span> OPEN TO OPPORTUNITIES
          </div>
         
        </div>
      </section>

      
<section className="about-section" id="about">
  <div className="section-heading">
    <span>01 / ABOUT ME</span>
    <h2>Building solutions<br />with <em>purpose.</em></h2>
  </div>

  <div className="about-content">
    <div className="about-intro">
      <p>
        I'm an Appian Developer with 1.3+ years of
        professional experience in developing business
        applications and workflow automation solutions.
      </p>
      <p>
        My experience includes independently developing
        application interfaces, designing data models,
        building process workflows and translating
        business requirements into practical solutions.
        I've also been involved in stakeholder discussions,
        deployment, testing and technical documentation.
      </p>
    </div>

    <div className="about-details">
      <div className="detail-card">
        <span>01</span>
        <h3>Appian Development</h3>
        <p>Developing SAIL interfaces, expression rules and process models.</p>
      </div>

      <div className="detail-card">
        <span>02</span>
        <h3>Data & Workflow Design</h3>
        <p>Creating structured record models, relationships and process-driven solutions.</p>
      </div>

      <div className="detail-card">
        <span>03</span>
        <h3>End-to-End Ownership</h3>
        <p>Contributing across requirements, development, validation and technical documentation.</p>
      </div>
    </div>
  </div>
</section>

<section className="skills-section" id="skills">
  <div className="section-heading">
    <span>02 / MY TOOLKIT</span>
    <h2>Tools & <em>technologies.</em></h2>
  </div>

  <p className="skills-intro">
    Technical skills and development practices built
    through hands-on experience and continuous learning.
  </p>

  <div className="skills-grid">
    <div className="skill-panel featured">
      <span className="panel-number">01 / CORE PLATFORM</span>
      <h3>Appian Development</h3>
      <div className="skill-tags">
        <span>SAIL Interfaces</span>
        <span>Record Types</span>
        <span>Process Models</span>
        <span>Expression Rules</span>
        <span>CDTs</span>
        <span>Sites</span>
        <span>Reports</span>
        <span>Web APIs</span>
        <span>Integrations</span>
      </div>
    </div>

    <div className="skill-panel">
      <span className="panel-number">02 / DATA MANAGEMENT</span>
      <h3>Database & Data Modelling</h3>
      <div className="skill-tags">
        <span>MySQL</span>
        <span>Data Modelling</span>
        <span>Record Relationships</span>
        <span>CDTs</span>
      </div>
    </div>

    <div className="skill-panel">
      <span className="panel-number">03 / PROGRAMMING</span>
      <h3>Programming Languages</h3>
      <div className="skill-tags">
        <span>C</span>
        <span>Python — Basic</span>
        <span>Java — Beginner</span>
      </div>
    </div>

    <div className="skill-panel">
      <span className="panel-number">04 / DEVELOPMENT PRACTICES</span>
      <h3>Tools & Practices</h3>
      <div className="skill-tags">
        <span>Git</span>
        <span>Testing</span>
        <span>Debugging</span>
        <span>Role-based Security</span>
        <span>Workflow Automation</span>
      </div>
    </div>
  </div>
</section>


<section className="experience-section" id="experience">
  <div className="section-heading">
    <span>03 / CAREER JOURNEY</span>
    <h2>Where I've <em>worked.</em></h2>
  </div>

  <div className="experience-card">
    <div className="experience-left">
      <span className="experience-date">JUN 2025 — AUG 2026</span>
      <span className="experience-duration">1.3 YEARS</span>
    </div>

    <div className="experience-right">
      <span className="experience-type">PROFESSIONAL EXPERIENCE</span>
      <h3>Appian Developer</h3>
      <h4>WNS Global Services Private Limited</h4>

      <p>
        Contributed to the development and delivery of
        business applications using Appian, translating
        business requirements into functional solutions.
        Took ownership of application development activities,
        including interface design, workflow implementation,
        data modelling, testing and technical documentation.
      </p>

      <div className="experience-highlights">
        <span>SAIL Interfaces</span>
        <span>Process Models</span>
        <span>Record Types</span>
        <span>Expression Rules</span>
        <span>Data Modelling</span>
        <span>Stakeholder Collaboration</span>
        <span>Deployment & Validation</span>
        <span>Technical Documentation</span>
      </div>
    </div>
  </div>
</section>

      
<section className="projects-section" id="projects">
  <div className="section-heading">
    <span>04 / SELECTED WORK</span>
    <h2>Things I've <em>built.</em></h2>
  </div>

  <p className="projects-intro">
    Building practical business applications through thoughtful
    development, structured data modelling and workflow automation.
  </p>

  <article className="project-card">
    <div className="project-visual">
      <div className="project-visual-label">FEATURED PROJECT / 01</div>

      <div className="project-screen">
        <div className="screen-top">
          <span className="screen-dot"></span>
          <span className="screen-dot"></span>
          <span className="screen-dot"></span>
          <span className="screen-title">TRAINING MANAGEMENT</span>
        </div>

        <div className="screen-content">
          <div className="screen-sidebar">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
                  </div>

          <div className="screen-main">
            <div className="screen-heading"></div>
            <div className="screen-metrics">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="screen-table">
              <i></i>
              <i></i>
              <i></i>
              <i></i>
            </div>
          </div>
        </div>
      </div>

      <div className="project-glow"></div>
    </div>

    <div className="project-info">
      <div className="project-meta">
        <span>01 — PROFESSIONAL APPLICATION</span>
        <span className="project-status">DEPLOYED & VALIDATED</span>
      </div>

      <h3>Training Management Application</h3>
      <p className="project-alias"></p>

      <p className="project-description">
        An end-to-end Appian application designed to manage
        organizational training activities, from training setup
        and batch management to trainee learning, assessments
        and reporting.
      </p>

      <div className="project-tech">
        <span>Appian</span>
        <span>SAIL</span>
        <span>Expression Rules</span>
        <span>Process Models</span>
        <span>Record Types</span>
      </div>

      <div className="project-footer">
        <span>INDEPENDENT DEVELOPMENT OWNERSHIP</span>
        <button
  type="button"
  className={`project-arrow ${showProjectDetails ? 'is-open' : ''}`}
  aria-expanded={showProjectDetails}
  aria-label={showProjectDetails ? 'Hide project details' : 'Show project details'}
  onClick={() => setShowProjectDetails((current) => !current)}
>
  ↗
</button>
      </div>
    </div>
  </article>

  {showProjectDetails && (
  <div className="project-details">
    { <div className="project-details">
    <div className="project-detail-heading">
      <span>PROJECT BREAKDOWN</span>
      <h3>From requirements to deployment.</h3>
      <p>
        Initially started as a team initiative, the project
        eventually became an application I independently
        took ownership of and developed further.
      </p>
    </div>

    <div className="project-responsibilities">
      <div className="responsibility-card">
        <span className="responsibility-number">01</span>
        <h4>Application Development</h4>
        <p>
          Independently developed SAIL interfaces, Expression
          Rules and Process Models to support the application's
          training management workflows and functionality.
        </p>
      </div>

      <div className="responsibility-card">
        <span className="responsibility-number">02</span>
        <h4>Data Modelling</h4>
        <p>
          Took responsibility for data management, defining
          required fields and creating 15 Record Types with
          relationships between them to support application data.
        </p>
      </div>

      <div className="responsibility-card">
        <span className="responsibility-number">03</span>
        <h4>Stakeholder Collaboration</h4>
        <p>
          Participated in requirement discussions with the
          Delivery Manager, demonstrated development progress,
          gathered feedback and incorporated changes.
        </p>
      </div>

      <div className="responsibility-card">
        <span className="responsibility-number">04</span>
        <h4>Deployment & Validation</h4>
        <p>
          Participated in application deployment by exporting
          and importing the application across environments,
          followed by testing and validation. No defects were
          identified during my validation.
        </p>
      </div>

      <div className="responsibility-card">
        <span className="responsibility-number">05</span>
        <h4>Technical Documentation</h4>
        <p>
          Prepared the complete technical documentation,
          providing a reference for application understanding
          and knowledge transfer.
        </p>
      </div>

      <div className="responsibility-card">
        <span className="responsibility-number">06</span>
        <h4>Study Material Support</h4>
        <p>
          Supported the Study Material module's developer and
          later handled its work when the developer was unavailable.
        </p>
      </div>
    </div>

    <div className="project-modules">
      <div className="project-detail-heading">
        <span>APPLICATION FUNCTIONALITY</span>
        <h3>Five key areas of the application.</h3>
      </div>

      <div className="module-list">
        <div className="module-item">
          <span>01</span>
          <div>
            <h4>Admin</h4>
            <p>
              Training streams, training plans, study material
              configuration and quiz creation.
            </p>
          </div>
        </div>

        <div className="module-item">
          <span>02</span>
          <div>
            <h4>Trainer</h4>
            <p>
              Batch creation, trainee details, daily training
              progress, feedback and batch management.
            </p>
          </div>
        </div>

        <div className="module-item">
          <span>03</span>
          <div>
            <h4>Study Material</h4>
            <p>
              Access to learning topics and their associated
              study resources.
            </p>
          </div>
        </div>

        <div className="module-item">
          <span>04</span>
          <div>
            <h4>Quiz</h4>
            <p>
              Topic-based assessments, quiz attempts and
              answer review.
            </p>
          </div>
        </div>

        <div className="module-item">
          <span>05</span>
          <div>
            <h4>Reports</h4>
            <p>
              Year-wise training reports, monthly summaries,
              batch-level details and filters.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div className="project-outcome">
      <span>MY CONTRIBUTION</span>
      <h3>End-to-end ownership beyond development.</h3>
      <p>
        This experience strengthened my ability to take
        ownership of an application, translate stakeholder
        requirements into working features, manage application
        data and support delivery through deployment,
        validation and documentation.
      </p>
    </div>
    </div>}
  </div>
)}
</section>


<section className="credentials-section" id="education">
  <div className="section-heading">
    <span>05 / CREDENTIALS</span>
    <h2>Learning & <em>growing.</em></h2>
  </div>

  <div className="credentials-grid">
    <article className="credential-card certification-card">
      <span className="credential-index">01 / PROFESSIONAL CERTIFICATION</span>
      <div className="credential-icon">✳</div>
      <h3>Appian Certified Associate Developer</h3>
      <p className="credential-code">ACD100</p>
      <p className="credential-description">
        Certified in Appian application development,
        demonstrating foundational knowledge of the
        Appian platform and its development concepts.
      </p>
      <span className="credential-tag">APPIAN CERTIFIED</span>
    </article>

    <article className="credential-card">
      <span className="credential-index">02 / ACADEMIC QUALIFICATION</span>
      <div className="credential-icon">⌘</div>
      <h3>Bachelor of Engineering</h3>
      <p className="credential-code">
        Electronics & Communication Engineering
      </p>
      <p className="credential-description">
        Built an academic foundation in engineering,
        analytical thinking and technical problem-solving.
      </p>
      <span className="credential-tag">B.E. · ECE</span>
    </article>
  </div>
</section>

<section className="contact-section" id="contact">
  <div className="contact-content">
    <span className="contact-eyebrow">06 / LET'S CONNECT</span>

    <h2>
      Let's create<br />
      something <em>meaningful.</em>
    </h2>

    <p>
      I'm open to opportunities in Appian development
      where I can apply my technical skills, contribute
      to business solutions and continue growing as a developer.
      I'd love to hear from you.
    </p>

    <a
      href="mailto:indhumirthi08@gmail.com"
      className="contact-button"
    >
      Get in touch <span>↗</span>
    </a>
  </div>

  <div className="contact-decoration">HELLO.</div>
</section>
{/* <footer className="site-footer">
  <a href="#home" className="footer-logo">
    INDHU<span>.</span>
  </a>

  <p>Building meaningful digital solutions.</p>

  <div className="footer-links">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#experience">Experience</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>

  <div className="footer-socials">
  <a
  href="https://www.linkedin.com/in/indhu-priya-63753724b/"
  target="_blank"
  rel="noreferrer"
>
  LinkedIn ↗
</a>
    <a href="https://github.com/INDHUPRIYA-D-80" target="_blank" rel="noreferrer">
      GitHub ↗
    </a>
  </div>

  <span className="copyright">
    © 2026 INDHU PRIYA. ALL RIGHTS RESERVED.
  </span>
</footer> */}

      <div className="bottom-line">
        <span>BASED IN TAMIL NADU, INDIA</span>
        <span>DESIGNED TO BUILD WHAT MATTERS ↘</span>
      </div>
    </main>
  );
}



export default App;
