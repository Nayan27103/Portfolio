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
                <h4>Software Developer</h4>
                <h5>SoftStandard Solutions, Hyderabad (Onsite)</h5>
              </div>
              <h3>2026–Now</h3>
            </div>
            <p>
              May 2026 – Present. Architecting production-grade Python &amp;
              Django web applications with embedded Generative AI and LLM
              components. Co-leading engineering for Leelu AI and Oppora AI
              (chatbot modules, prompt engineering sequences, automated CRM
              lifecycles), exposing scalable REST APIs, and implementing
              distributed async task processing with Celery and Redis.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>Digiprima Technology, Indore (Onsite)</h5>
              </div>
              <h3>2025–26</h3>
            </div>
            <p>
              June 2025 – April 2026. Architected intelligent automation
              workflows via n8n and Make.com, reducing manual administrative
              data pipelines by 40%. Deployed OpenAI GPT chatbots sustaining
              1,000+ daily interactions, built Playwright and Selenium test
              pipelines for continuous deployment, and optimized MySQL schemas
              for peak concurrency.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech, CSE (Artificial Intelligence)</h4>
                <h5>Medi-Caps University, Indore, MP</h5>
              </div>
              <h3>2021–25</h3>
            </div>
            <p>
              CGPA: 8.31 / 10.0. Solved 200+ complex DSA challenges, served as
              University Class Representative and science club AI/ML workshop
              coordinator, and earned certifications in AWS Cloud Foundations,
              Microsoft GenAI &amp; ML Fundamentals, and Cisco Cybersecurity
              Essentials.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;