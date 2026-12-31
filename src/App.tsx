// import { useState } from 'react';
function App() {
 return (
    <main className="portfolio">
      
<nav className="navbar">
  <a className="logo" href="#">Indhu Priya</a>

  <div className="nav-actions">
    <a
      href="/IndhuPriya_Resume.pdf"
      className="nav-action"
      download
    >
      <span>↓</span>
      Download Resume
    </a>

    <a
      href="https://www.linkedin.com/in/indhu-priya-63753724b/"
      className="nav-action"
      target="_blank"
      rel="noreferrer"
    >
      <span className="linkedin-symbol">in</span>
      LinkedIn
    </a>

    <a href="#contact" className="nav-action">
      <span>✉</span>
      Contact
    </a>
  </div>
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
  Appian Developer with experience in building business
  applications, workflow automation and practical
  solutions that address business needs.
</p>


          

<div className="hero-actions">
  <a href="#projects" className="primary-btn">
    Explore My Work 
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
<p className="photo-tagline">Learn. Build. Evolve.</p>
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
    <h2>Building business<br />solutions with <em>purpose.</em></h2>
  </div>

  <div className="about-content">
    
<div className="about-intro">
  <p>
    I'm an Appian Developer who enjoys working across
    different aspects of application development, from
    understanding business requirements to building
    functional solutions. I value continuous learning,
    practical problem-solving, and the opportunity to
    take on new challenges.
  </p>

  <p>
    I hold a Bachelor's degree in Electronics and
    Communication Engineering and started my professional
    career at WNS Global Services as an Associate Technical
    Consultant. During my time there, I worked on
    Appian-based enterprise applications, contributing
    to application development, workflow automation,
    user interface design, and business process solutions.
  </p>

  <p>
    My experience has helped me develop a practical
    understanding of the application development lifecycle,
    from translating requirements into solutions to
    testing, debugging, and maintaining applications.
    I enjoy taking ownership of my work, collaborating
    with others, and continuously improving the way I
    approach technical challenges.
  </p>

  <p>
    Going forward, I look forward to expanding my technical
    capabilities, exploring emerging technologies, and
    contributing to solutions that bring together
    technology and business needs.
  </p>
</div>


    <div className="about-details">
      <div className="detail-card">
        <span>01</span>
        <h3>Appian Development</h3>
        <p>
          Building SAIL interfaces, expression rules,
          process models and application features.
        </p>
      </div>

      <div className="detail-card">
        <span>02</span>
        <h3>Data & Workflow Design</h3>
        <p>
          Structuring record types, defining relationships
          and developing workflow-driven solutions.
        </p>
      </div>

      <div className="detail-card">
        <span>03</span>
        <h3>Requirements to Delivery</h3>
        <p>
          Understanding requirements, collaborating with
          stakeholders and contributing to testing,
          deployment and documentation.
        </p>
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

    <div className="skill-panel">
  <span className="panel-number">05 / BUSINESS & DELIVERY</span>
  <h3>Requirements & Collaboration</h3>
  <div className="skill-tags">
    <span>Requirement Gathering</span>
    <span>Requirement Analysis</span>
    <span>Stakeholder Management</span>
    <span>Workflow Documentation</span>
    <span>Technical Documentation</span>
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
      <span className="experience-duration">1.2+ YEARS</span>
    </div>

    <div className="experience-right">
      <span className="experience-type">PROFESSIONAL EXPERIENCE</span>
      <h3>Associate Technical Consultant</h3>
      <h4>WNS Global Services Private Limited</h4>

      <p>
        Worked on Appian-based enterprise applications,
        contributing to low-code application development,
        workflow automation and business process solutions.
        Took ownership of application development activities,
        including interface design, data modelling, business
        logic implementation, testing and deployment validation.
      </p>

      <div className="experience-responsibilities">
        <div>
          <h5>Application Development</h5>
          <p>
            Built 15+ responsive SAIL interfaces with
            field-level validations, conditional visibility
            and reusable components. Developed Expression
            Rules and Query Rules to support application logic
            and data retrieval.
          </p>
        </div>

        <div>
          <h5>Data Modelling & Management</h5>
          <p>
            Designed 15 Record Types and Custom Data Types
            (CDTs), established data relationships and
            configured SQL table mappings with Appian
            data stores and entities.
          </p>
        </div>

        <div>
          <h5>Workflow Automation & Security</h5>
          <p>
            Developed Process Models using start forms,
            gateways, subprocesses and Smart Services.
            Configured role-based access and separate
            application experiences for Admin, Trainer
            and Trainee users.
          </p>
        </div>

        <div>
          <h5>Testing & Collaboration</h5>
          <p>
            Performed functional testing, expression rule
            profiling and debugging across interfaces,
            rules and Process Models. Participated in
            requirement discussions and Delivery Manager
            feedback sessions, and resolved 10+ JIRA-tracked
            defects.
          </p>
        </div>
      </div>

      <div className="experience-highlights">
        <span>Appian</span>
        <span>SAIL Interfaces</span>
        <span>Process Models</span>
        <span>Record Types</span>
        <span>CDTs</span>
        <span>SQL / MySQL</span>
        <span>JIRA</span>
        <span>Git</span>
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

{/* LEFT COLUMN */}
<div className="project-info">

  <div className="project-meta">
    <span>01 — PROFESSIONAL PROJECT</span>
  </div>

  <h3>Training Management Application</h3>

  <div className="project-tech">
    <span>Appian</span>
    <span>SAIL</span>
    <span>Expression Rules</span>
    <span>Process Models</span>
    <span>Record Types</span>
    <span>CDTs</span>
  </div>

  <p className="project-intro">
  An end-to-end Appian application designed to manage
  organizational training activities, from training setup
  and batch management to trainee learning, assessments
  and reporting. The application brings together
  administrative configuration, trainer operations,
  study materials, quizzes and training reports.
</p>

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

  <div className="project-footer">
    <span>INDEPENDENT DEVELOPMENT OWNERSHIP</span>
  </div>

</div>

{/* RIGHT COLUMN */}
<div className="project-description-panel">

  <span className="project-type-label">INTERNAL APP</span>

  <div className="project-details">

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
  </div>
</div>

</article>

<article className="project-card">
  <div className="project-info">
    <div className="project-meta">
      <span>02 — PROFESSIONAL PROJECT</span>
    </div>

    <h3>Show Promo Deliverable Management</h3>

    <div className="project-tech">
  <span>Appian</span>
  <span>SAIL</span>
  <span>Record Types</span>
  <span>Process Models</span>
  <span>Expression Rules</span>
  <span>Excel Export</span>
</div>

    <div className="project-footer">
      <span>INDEPENDENT DEVELOPMENT OWNERSHIP</span>
    </div>
  </div>

  <div className="project-description-panel">
    <span className="project-type-label">POC</span>
    <span className="description-heading">
  PROJECT OVERVIEW
</span>
    <p>
      An Appian application designed to manage show promotional
      deliverable requests through a structured approval workflow.
      The application supports request submission by Production,
      review by Creative, and final approval or rejection by
      Media Science, with status tracking throughout the process.
    </p>
    <div className="project-highlights">
  <span>KEY CAPABILITIES</span>
  <div className="highlight-tags">
    <span>Three-Stage Approvals</span>
    <span>Automated Notifications</span>
    <span>Excel Export & Reporting</span>
  </div>
</div>
  </div>
</article>

<article className="project-card">
  <div className="project-info">
    <div className="project-meta">
      <span>03 — PROFESSIONAL PROJECT</span>
    </div>

    <h3>Issue Work Permission</h3>

    <div className="project-tech">
  <span>Appian</span>
  <span>SAIL</span>
  <span>Process Models</span>
  <span>Smart Services</span>
  <span>Email Automation</span>
  <span>Document Generation</span>
</div>

    <div className="project-footer">
      <span>INDEPENDENT DEVELOPMENT OWNERSHIP</span>
    </div>
  </div>

  <div className="project-description-panel">
    <span className="project-type-label">POC</span>
    <span className="description-heading">
  PROJECT OVERVIEW
</span>
    <p>
      An Appian-based application designed to digitize contractor
      work-permission requests through a structured approval
      process involving Supervision, Safety and Security
      departments. It manages safety conditions, multi-stage
      approvals and digitally signed work-permit generation.
    </p>
    <div className="project-highlights">
  <span>KEY CAPABILITIES</span>
  <div className="highlight-tags">
    <span>Multi-stage Approvals</span>
    <span>Safety Validation</span>
    <span>Digital Permits</span>
  </div>
</div>
  </div>
</article>


<article className="project-card">
  <div className="project-info">
    <div className="project-meta">
      <span>04 — PROFESSIONAL PROJECT</span>
    </div>

    <h3>Car Insurance Claim Management</h3>

    <div className="project-tech">
  <span>Appian</span>
  <span>SAIL</span>
  <span>Record Types</span>
  <span>CDTs</span>
  <span>Expression Rules</span>
  <span>Role-Based Security</span>
</div>

    <div className="project-footer">
      <span>DEVELOPMENT HANDLED INDEPENDENTLY · TEAM PROJECT</span>
    </div>
  </div>

  <div className="project-description-panel">
    <span className="project-type-label">POC</span>
    <span className="description-heading">
  PROJECT OVERVIEW
</span>
    <p>
      An Appian application designed to streamline car insurance
      claim submissions by dealer service stations. It manages
      claims through a Maker–Checker review process followed by
      Finance approval, with claim tracking, automated
      notifications and audit history.
    </p>
    <div className="project-highlights">
  <span>KEY CAPABILITIES</span>
  <div className="highlight-tags">
    <span>Maker–Checker Review</span>
    <span>Finance Approval</span>
    <span>Claim Tracking</span>
  </div>
</div>
  </div>
</article>
<div className="academic-projects-heading">
  <span>02 / ACADEMIC & TECHNICAL WORK</span>
  <h2>Beyond <em>Appian.</em></h2>
  <p>
    Academic projects exploring computer vision,
    robotics and engineering applications.
  </p>
</div>

<article className="project-card">
  <div className="project-info">
    <div className="project-meta">
      <span>01 — ACADEMIC PROJECT</span>
    </div>

    <h3>YOLO-Based Weed Detection</h3>

    <div className="project-tech">
  <span>Python</span>
  <span>YOLO Model Variants</span>
  <span>Google Colab</span>
  <span>NVIDIA Jetson Orin Nano</span>
</div>
    <div className="project-footer">
      <span>AGRICULTURAL COMPUTER VISION</span>
    </div>
  </div>

  <div className="project-description-panel">
    <span className="project-type-label">ACADEMIC</span>
    <span className="description-heading">
  PROJECT OVERVIEW
</span>
    <p>
      Developed an agricultural weed detection system using
      YOLOv8 with approximately 700 original images across
      turmeric, onion and weed datasets. Evaluated YOLOv8s
      and YOLOv8n models, selecting YOLOv8n with 98.64%
      accuracy and 227.3 FPS for implementation on the
      NVIDIA Jetson Orin Nano.
    </p>
    <div className="project-highlights">
  <span>KEY CAPABILITIES</span>
  <div className="highlight-tags">
  <span>Model Performance Benchmarking</span>
  <span>Real-Time Weed Detection</span>
  <span>Edge Deployment</span>
</div>
</div>
  </div>
</article>
<article className="project-card">
  <div className="project-info">
    <div className="project-meta">
      <span>02 — ACADEMIC PROJECT</span>
    </div>

    <h3>Agricultural Robotic End Effector</h3>

    <div className="project-tech">
  <span>Robotics</span>
  <span>Mechanical Design</span>
  <span>Actuator Mechanisms</span>
  <span>Agricultural Engineering</span>
</div>

    <div className="project-footer">
      <span>AGRICULTURAL ROBOTICS · RESEARCH PROJECT</span>
    </div>
  </div>

  <div className="project-description-panel">
    <span className="project-type-label">ACADEMIC</span>
    <span className="description-heading">
  PROJECT OVERVIEW
</span>
    <p>
      Worked on the design and development of an agricultural
      robotic end effector, focusing on mechanical components
      and actuator-based movement. Contributed to the
      development and technical work, with the project
      documented through an academic research paper.
    </p>
    <div className="project-highlights">
  <span>KEY CAPABILITIES</span>
  <div className="highlight-tags">
  <span>Dual End Effector Design</span>
  <span>Weed Extraction & Rotary Destruction</span>
  <span>Agricultural Robotic Mechanisms</span>
</div>
</div>
  </div>
</article>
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
      <p className="credential-code">ACD100  <span className="credential-tag">APPIAN CERTIFIED</span></p>
      <p className="credential-description">
        Certified in Appian application development,
        demonstrating foundational knowledge of the
        Appian platform and its development concepts.
      </p>

<a
  href="https://community.appian.com/members/indhupriyad634717-301839"
  target="_blank"
  rel="noreferrer"
  className="certificate-link"
>
  View Appian Profile 
</a>

     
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
  I'm open to opportunities where I can apply my
  knowledge, strengthen my technical skills, take on
  new challenges and contribute to meaningful solutions.
  I'm always eager to learn, grow professionally and
  be part of a team that creates value through technology.
</p>


   
<a
  href="mailto:indhumirthi08@gmail.com"
  className="contact-button"
  onClick={(event) => {
    if (window.matchMedia("(min-width: 769px)").matches) {
      event.preventDefault();

      window.location.href =
        "https://mail.google.com/mail/?view=cm&fs=1&to=indhumirthi08@gmail.com";
    }
  }}
>
  Get in touch <span>↗</span>
</a>

  </div>

  {/* <div className="contact-decoration">HELLO.</div> */}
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

  <span className="footer-copyright">
    © 2026 INDHU PRIYA D. ALL RIGHTS RESERVED.
  </span>

  <span>DESIGNED & BUILT WITH PURPOSE</span>
</div>
    </main>
  );
}



export default App;
