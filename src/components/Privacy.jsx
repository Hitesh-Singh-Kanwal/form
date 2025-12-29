import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Privacy = () => {
  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #0a0a0a;
          color: #ffffff;
        }
      `}</style>
      
      <div style={styles.header}>
        <Link to="/" style={styles.backLink}>
          <ArrowLeft size={20} />
          Back to Home
        </Link>
      </div>

      <div style={styles.content}>
        <h1 style={styles.title}>Privacy Policy</h1>
        <p style={styles.effectiveDate}>Effective Date: January 1, 2025</p>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>1. Introduction</h2>
          <p style={styles.paragraph}>
            PrimaLabs ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our hardware-in-the-loop AI optimization platform and related services (collectively, the "Services"). Please read this Privacy Policy carefully. If you do not agree with the terms of this Privacy Policy, please do not access the Services.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>2. Information We Collect</h2>
          
          <h3 style={styles.subsectionTitle}>2.1 Information You Provide to Us</h3>
          <p style={styles.paragraph}>
            We collect information that you voluntarily provide to us when you:
          </p>
          <ul style={styles.list}>
            <li>Register for an account or request a demo</li>
            <li>Use our Services or interact with our platform</li>
            <li>Contact us for support or inquiries</li>
            <li>Subscribe to our newsletters or marketing communications</li>
          </ul>
          <p style={styles.paragraph}>
            This information may include your name, email address, company name, job title, phone number, and any other information you choose to provide.
          </p>

          <h3 style={styles.subsectionTitle}>2.2 Technical and Usage Information</h3>
          <p style={styles.paragraph}>
            When you use our Services, we automatically collect certain technical and usage information, including:
          </p>
          <ul style={styles.list}>
            <li>Hardware configuration data and system specifications</li>
            <li>AI workload parameters and optimization metrics</li>
            <li>Performance benchmarks and efficiency measurements</li>
            <li>IP addresses, browser type, and device information</li>
            <li>Log data, cookies, and similar tracking technologies</li>
          </ul>

          <h3 style={styles.subsectionTitle}>2.3 Cookies and Tracking Technologies</h3>
          <p style={styles.paragraph}>
            We use cookies, web beacons, and similar tracking technologies to collect information about your browsing activities and preferences. You can control cookie settings through your browser preferences, but disabling cookies may limit your ability to use certain features of our Services.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>3. How We Use Your Information</h2>
          <p style={styles.paragraph}>
            We use the information we collect to:
          </p>
          <ul style={styles.list}>
            <li>Provide, operate, and maintain our Services</li>
            <li>Optimize AI configurations and improve platform performance</li>
            <li>Process and complete transactions</li>
            <li>Send administrative information, updates, and security alerts</li>
            <li>Respond to customer service requests and provide support</li>
            <li>Analyze usage patterns and improve our Services</li>
            <li>Conduct research and development for new features</li>
            <li>Detect, prevent, and address technical issues and security threats</li>
            <li>Comply with legal obligations and enforce our terms</li>
            <li>Send marketing communications (with your consent)</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>4. Information Sharing and Disclosure</h2>
          <p style={styles.paragraph}>
            We may share your information in the following circumstances:
          </p>
          <ul style={styles.list}>
            <li><strong>Service Providers:</strong> We may share information with third-party vendors and service providers who perform services on our behalf, such as cloud hosting, data analytics, payment processing, and customer support</li>
            <li><strong>Business Transfers:</strong> In connection with any merger, sale, acquisition, or transfer of all or a portion of our business assets</li>
            <li><strong>Legal Requirements:</strong> When required by law, subpoena, or other legal process, or when necessary to protect our rights, safety, or property, or that of others</li>
            <li><strong>With Your Consent:</strong> When you provide explicit consent to share your information with third parties</li>
            <li><strong>Aggregated Data:</strong> We may share aggregated or de-identified information that cannot reasonably be used to identify you</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>5. Data Security</h2>
          <p style={styles.paragraph}>
            We implement appropriate technical and organizational security measures to protect your information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption in transit and at rest, access controls, secure data centers, regular security assessments, and employee training on data protection. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security. You are responsible for maintaining the security of your account credentials.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>6. Data Retention</h2>
          <p style={styles.paragraph}>
            We retain your information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When determining retention periods, we consider factors such as the nature of the information, the purposes for which it was collected, and applicable legal requirements. When we no longer need your information, we will securely delete or anonymize it in accordance with our data retention policies.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>7. Your Rights and Choices</h2>
          <p style={styles.paragraph}>
            Depending on your location, you may have certain rights regarding your personal information, including:
          </p>
          <ul style={styles.list}>
            <li><strong>Access:</strong> Request access to and receive a copy of your personal information</li>
            <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
            <li><strong>Deletion:</strong> Request deletion of your personal information, subject to certain exceptions</li>
            <li><strong>Objection:</strong> Object to certain processing activities, including direct marketing</li>
            <li><strong>Restriction:</strong> Request restriction of processing in certain circumstances</li>
            <li><strong>Portability:</strong> Request transfer of your information to another service provider</li>
            <li><strong>Withdraw Consent:</strong> Withdraw consent for marketing communications at any time</li>
          </ul>
          <p style={styles.paragraph}>
            To exercise these rights, please contact us at privacy@primalabs.ai. We will respond to your request within the timeframe required by applicable law. You also have the right to lodge a complaint with a supervisory authority if you believe we have violated your privacy rights.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>8. International Data Transfers</h2>
          <p style={styles.paragraph}>
            Your information may be transferred to and processed in countries other than your country of residence, including the United States. These countries may have data protection laws that differ from those in your jurisdiction. When we transfer information internationally, we implement appropriate safeguards to ensure your information receives adequate protection in accordance with this Privacy Policy and applicable law. These safeguards may include Standard Contractual Clauses approved by the European Commission or other legally recognized transfer mechanisms.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>9. Children's Privacy</h2>
          <p style={styles.paragraph}>
            Our Services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children under 18. If you are a parent or guardian and believe we have collected information from a child under 18, please contact us immediately at privacy@primalabs.ai, and we will take steps to delete such information.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>10. Third-Party Links and Services</h2>
          <p style={styles.paragraph}>
            Our Services may contain links to third-party websites, applications, or services that are not operated by us. This Privacy Policy does not apply to such third-party services. We encourage you to review the privacy policies of any third-party services before providing them with your information. We are not responsible for the privacy practices or content of third parties.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>11. California Privacy Rights</h2>
          <p style={styles.paragraph}>
            If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA), including:
          </p>
          <ul style={styles.list}>
            <li>The right to know what personal information we collect, use, disclose, and sell</li>
            <li>The right to request deletion of your personal information</li>
            <li>The right to opt-out of the sale of your personal information (we do not sell personal information)</li>
            <li>The right to non-discrimination for exercising your CCPA rights</li>
          </ul>
          <p style={styles.paragraph}>
            To exercise these rights, please contact us at privacy@primalabs.ai or call us at [phone number]. We will verify your identity before processing your request.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>12. European Privacy Rights (GDPR)</h2>
          <p style={styles.paragraph}>
            If you are located in the European Economic Area (EEA), United Kingdom, or Switzerland, you have additional rights under the General Data Protection Regulation (GDPR), including the right to lodge a complaint with your local data protection authority. We process your personal information based on legal grounds such as consent, contractual necessity, legitimate interests, or compliance with legal obligations. For questions about our GDPR compliance or to exercise your rights, please contact privacy@primalabs.ai.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>13. Changes to This Privacy Policy</h2>
          <p style={styles.paragraph}>
            We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by posting the new Privacy Policy on our website and updating the "Effective Date" above. For significant changes, we may provide additional notice, such as through email or a prominent notice on our Services. Your continued use of the Services after such changes constitutes your acceptance of the updated Privacy Policy.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>14. Contact Us</h2>
          <p style={styles.paragraph}>
            If you have questions, concerns, or requests regarding this Privacy Policy or our privacy practices, please contact us at:
          </p>
          <p style={styles.paragraph}>
            <strong>PrimaLabs</strong><br />
            Email: privacy@primalabs.ai
          </p>
          <p style={styles.paragraph}>
            We will respond to your inquiry as soon as reasonably possible.
          </p>
        </section>
      </div>
    </div>
  );
};

const styles = {
  container: {
    background: "#0a0a0a",
    color: "#ffffff",
    minHeight: "100vh",
    padding: "2rem 0",
  },
  header: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "0 2rem",
    marginBottom: "2rem",
  },
  backLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    color: "#ff6b35",
    textDecoration: "none",
    fontSize: "0.95rem",
    fontWeight: 500,
    transition: "color 0.2s",
  },
  content: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "0 2rem",
  },
  title: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "3rem",
    fontWeight: 800,
    marginBottom: "0.5rem",
    color: "#ffffff",
  },
  effectiveDate: {
    color: "#a1a1aa",
    fontSize: "0.95rem",
    marginBottom: "3rem",
  },
  section: {
    marginBottom: "3rem",
  },
  sectionTitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "1.75rem",
    fontWeight: 700,
    marginBottom: "1rem",
    color: "#ffffff",
  },
  subsectionTitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "1.25rem",
    fontWeight: 600,
    marginTop: "1.5rem",
    marginBottom: "0.75rem",
    color: "#ffffff",
  },
  paragraph: {
    fontSize: "1rem",
    lineHeight: 1.7,
    color: "#a1a1aa",
    marginBottom: "1rem",
  },
  list: {
    fontSize: "1rem",
    lineHeight: 1.8,
    color: "#a1a1aa",
    marginLeft: "1.5rem",
    marginBottom: "1rem",
  },
};

export default Privacy;

