import type { Route } from "./+types/terms";
import { PublicHeader } from "~/components/public-header";
import { PublicFooter } from "~/components/public-footer";
import styles from "./terms.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Terms & Conditions - Monarch" },
    {
      name: "description",
      content: "Terms and conditions for Monarch content creation services.",
    },
  ];
}

export default function Terms() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Terms & Conditions</h1>
        <p className={styles.lastUpdated}>Last Updated: January 2025</p>
      </section>

      <div className={styles.content}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>1. Introduction</h2>
          <p className={styles.text}>
            By using Monarch's services, you agree to these terms and conditions. Please read them carefully before
            engaging our services.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>2. Services</h2>
          <p className={styles.text}>
            Monarch provides content creation, video editing, writing, and digital marketing services as described on
            our website. All services are subject to availability and scope agreement.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>3. Payment Terms</h2>
          <ul className={styles.list}>
            <li>50% advance payment required before project commencement</li>
            <li>Balance due upon delivery of final assets</li>
            <li>Payment accepted via bank transfer, UPI, or online methods</li>
            <li>Refunds available only in case of service non-delivery</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>4. Delivery Timeline</h2>
          <ul className={styles.list}>
            <li>Standard delivery: 2-3 weeks from project kickoff</li>
            <li>Rush delivery available at additional cost</li>
            <li>Timeline depends on project scope and complexity</li>
            <li>Delays caused by client feedback will extend delivery date</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>5. Revisions</h2>
          <ul className={styles.list}>
            <li>Standard packages include 2 revision rounds</li>
            <li>Additional revisions charged separately</li>
            <li>Major scope changes may require new quotation</li>
            <li>Revisions must be requested within 7 days of delivery</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>6. Intellectual Property</h2>
          <ul className={styles.list}>
            <li>Client owns final deliverables after full payment</li>
            <li>Monarch retains right to showcase work in portfolio (unless NDA signed)</li>
            <li>Stock assets licensed appropriately</li>
            <li>Client must not resell or redistribute deliverables</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>7. Confidentiality</h2>
          <p className={styles.text}>
            Client information kept confidential. Non-disclosure agreements (NDA) available upon request for sensitive
            projects.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>8. Cancellation Policy</h2>
          <ul className={styles.list}>
            <li>Cancellation within 24 hours of payment: Full refund</li>
            <li>After work begins: Partial refund based on work completed</li>
            <li>After delivery: No refunds</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>9. Liability</h2>
          <p className={styles.text}>
            We strive for excellence but cannot guarantee specific business outcomes. Monarch is not liable for
            third-party platform policy changes or algorithm updates affecting content performance.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>10. Contact</h2>
          <p className={styles.text}>
            For questions regarding these terms, please contact us at{" "}
            <a href="mailto:legal@monarchcontent.com">legal@monarchcontent.com</a>
          </p>
        </div>
      </div>

      <PublicFooter />
    </div>
  );
}
