import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer</h4>
                <h5>Coxwell Global Pvt. Ltd.</h5>
              </div>
              <h3>Feb 2025 - Present</h3>
            </div>
            <p>
              Led end-to-end development of Coxwell digital platforms:
              corporate website build, Polykart Shopify e-commerce delivery,
              and Altis Home UI planning. Implemented Coxwell Intelligence
              using ChatGPT API for product/service query handling to improve
              customer engagement and reduce support dependency. Delivered
              automation and full-stack solutions with n8n, Supabase, Render,
              and MCP server integrations.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer</h4>
                <h5>Vani Kabir Multiverse Pvt. Ltd.</h5>
              </div>
              <h3>Dec 2023 - Nov 2024</h3>
            </div>
            <p>
              Developed and maintained multiple business websites with
              responsive UI/UX, improved navigation, and interactive frontend
              components. Integrated WordPress and Shopify CMS workflows for
              faster content operations and implemented client-requested
              features aligned to business goals, brand consistency, and
              cross-browser reliability.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer</h4>
                <h5>Creative Hub Pvt. Ltd.</h5>
              </div>
              <h3>Jan 2023 - Nov 2023</h3>
            </div>
            <p>
              Built responsive websites for diverse client projects using
              modern frontend technologies. Executed UI customization, SEO
              implementation, and performance optimization to strengthen user
              experience, discoverability, and site speed. Provided ongoing
              maintenance and issue resolution for stable delivery.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer</h4>
                <h5>Oiomit Pvt. Ltd.</h5>
              </div>
              <h3>Oct 2021 - Dec 2022</h3>
            </div>
            <p>
              Delivered end-to-end website development across industries using
              HTML, CSS, JavaScript, Bootstrap, and WordPress. Improved UI
              layouts, responsiveness, and compatibility across devices and
              browsers while coordinating with clients and internal teams to
              implement feedback-driven enhancements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
