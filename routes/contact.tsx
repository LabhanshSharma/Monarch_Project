import type { Route } from "./+types/contact";
import { useState } from "react";
import { PublicHeader } from "~/components/public-header";
import { PublicFooter } from "~/components/public-footer";
import styles from "./contact.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact Us - Monarch" },
    {
      name: "description",
      content: "Get in touch with Monarch for your content creation needs.",
    },
  ];
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    timeline: "",
    details: "",
    source: "",
    agreeTerms: false,
    newsletter: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Save to localStorage (simulating database)
    const inquiries = JSON.parse(localStorage.getItem("inquiries") || "[]");
    inquiries.push({
      id: Date.now().toString(),
      ...formData,
      date: new Date().toISOString(),
      status: "new",
    });
    localStorage.setItem("inquiries", JSON.stringify(inquiries));

    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      budget: "",
      timeline: "",
      details: "",
      source: "",
      agreeTerms: false,
      newsletter: false,
    });

    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <div className={styles.page}>
      <PublicHeader />

      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Let's Create Together</h1>
        <p className={styles.heroSubtitle}>Reach out and let's discuss your next project</p>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.content}>
            <div className={styles.formSection}>
              <h2 className={styles.formTitle}>Send Us a Message</h2>

              {submitted && (
                <div className={styles.successMessage}>Thank you! We'll get back to you within 24 hours.</div>
              )}

              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Full Name <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={styles.input}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Email Address <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={styles.input}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Company/Brand Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Service Interested In</label>
                  <select name="service" value={formData.service} onChange={handleChange} className={styles.select}>
                    <option value="">Select a service</option>
                    <option value="social-media">Social Media Content</option>
                    <option value="video">Video Production</option>
                    <option value="writing">Content Writing</option>
                    <option value="promotions">Paid Promotions</option>
                    <option value="full-service">Full-Service Package</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Project Budget</label>
                  <select name="budget" value={formData.budget} onChange={handleChange} className={styles.select}>
                    <option value="">Select budget range</option>
                    <option value="under-25k">Under ₹25,000</option>
                    <option value="25k-50k">₹25,000 - ₹50,000</option>
                    <option value="50k-100k">₹50,000 - ₹1,00,000</option>
                    <option value="100k-plus">₹1,00,000+</option>
                    <option value="custom">Custom/Not Sure</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Project Timeline</label>
                  <select name="timeline" value={formData.timeline} onChange={handleChange} className={styles.select}>
                    <option value="">Select timeline</option>
                    <option value="urgent">Urgent (&lt; 1 week)</option>
                    <option value="normal">Normal (2-3 weeks)</option>
                    <option value="flexible">Flexible (1 month+)</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Project Details <span className={styles.required}>*</span>
                  </label>
                  <textarea
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    className={styles.textarea}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>How did you hear about us?</label>
                  <select name="source" value={formData.source} onChange={handleChange} className={styles.select}>
                    <option value="">Select source</option>
                    <option value="social-media">Social Media</option>
                    <option value="google">Google Search</option>
                    <option value="referral">Referral</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className={styles.checkboxGroup}>
                  <label className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      className={styles.checkbox}
                      required
                    />
                    I agree to the Terms & Conditions <span className={styles.required}>*</span>
                  </label>

                  <label className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      name="newsletter"
                      checked={formData.newsletter}
                      onChange={handleChange}
                      className={styles.checkbox}
                    />
                    Subscribe to newsletter for content tips
                  </label>
                </div>

                <button type="submit" className={styles.submitButton}>
                  Send Message
                </button>
              </form>
            </div>

            <div className={styles.contactInfo}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Contact Information</h3>
                <ul className={styles.infoList}>
                  <li>
                    <strong>Email:</strong>
                    <br />
                    <a href="mailto:hello@monarchcontent.com">hello@monarchcontent.com</a>
                  </li>
                  <li>
                    <strong>Phone:</strong>
                    <br />
                    +91-XXXXX-XXXXX
                  </li>
                  <li>
                    <strong>Address:</strong>
                    <br />
                    Mumbai, India
                  </li>
                </ul>
              </div>

              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Business Hours</h3>
                <ul className={styles.infoList}>
                  <li>Monday - Friday: 10:00 AM - 7:00 PM IST</li>
                  <li>Saturday: 10:00 AM - 4:00 PM IST</li>
                  <li>Sunday: Closed</li>
                </ul>
              </div>

              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Collaborations</h3>
                <ul className={styles.infoList}>
                  <li>
                    For brand partnerships:
                    <br />
                    <a href="mailto:collaborations@monarchcontent.com">collaborations@monarchcontent.com</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
