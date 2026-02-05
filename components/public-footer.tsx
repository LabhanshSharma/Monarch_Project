import { Link } from "react-router";
import { Crown, Instagram, Youtube, Linkedin, Twitter } from "lucide-react";
import styles from "./public-footer.module.css";

export function PublicFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.brandColumn}>
            <Link to="/" className={styles.logo}>
              <Crown className={styles.logoIcon} />
              <span className={styles.logoText}>MONARCH</span>
            </Link>
            <p className={styles.tagline}>Content That Commands Attention</p>
            <p className={styles.description}>
              We are a team of content creators, video editors, writers, and social media specialists helping brands
              dominate digital platforms.
            </p>
            <div className={styles.socialLinks}>
              <a href="https://instagram.com" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                <Instagram className={styles.socialIcon} />
              </a>
              <a href="https://youtube.com" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                <Youtube className={styles.socialIcon} />
              </a>
              <a href="https://linkedin.com" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                <Linkedin className={styles.socialIcon} />
              </a>
              <a href="https://twitter.com" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                <Twitter className={styles.socialIcon} />
              </a>
            </div>
          </div>

          <div className={styles.column}>
            <h3>Company</h3>
            <ul className={styles.linkList}>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className={styles.column}>
            <h3>Services</h3>
            <ul className={styles.linkList}>
              <li>
                <a href="#services">Social Media</a>
              </li>
              <li>
                <a href="#services">Video Production</a>
              </li>
              <li>
                <a href="#services">Content Writing</a>
              </li>
              <li>
                <a href="#services">Paid Promotions</a>
              </li>
            </ul>
          </div>

          <div className={styles.column}>
            <h3>Contact</h3>
            <ul className={styles.linkList}>
              <li>hello@monarchcontent.com</li>
              <li>+91-XXXXX-XXXXX</li>
              <li>Mumbai, India</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <div className={styles.copyright}>
            <span>© 2025 Monarch. All rights reserved.</span>
          </div>
          <div className={styles.legalLinks}>
            <Link to="/terms" className={styles.termsButton}>Terms & Conditions</Link>
            <a href="#privacy" className={styles.privacyLink}>Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
