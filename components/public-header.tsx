import { Link } from "react-router";
import { Crown, Menu, X } from "lucide-react";
import { ColorSchemeToggle } from "~/components/ui/color-scheme-toggle/color-scheme-toggle";
import { useState } from "react";
import styles from "./public-header.module.css";

export function PublicHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <Crown className={styles.logoIcon} />
          <span className={styles.logoText}>MONARCH</span>
        </Link>

        <nav className={styles.nav}>
          <ul className={styles.navLinks}>
            <li>
              <Link to="/" className={styles.navLink}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={styles.navLink}>
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className={styles.navLink}>
                Contact
              </Link>
            </li>
          </ul>

          <div className={styles.headerActions}>
            <ColorSchemeToggle />
            <Link to="/contact">
              <button className={styles.ctaButton}>Get Started</button>
            </Link>
          </div>

          <button 
            className={styles.mobileMenuButton} 
            aria-label="Menu"
            onClick={toggleMobileMenu}
          >
            {mobileMenuOpen ? (
              <X className={styles.mobileMenuIcon} />
            ) : (
              <Menu className={styles.mobileMenuIcon} />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <ul className={styles.mobileNavLinks}>
            <li>
              <Link to="/" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                Contact
              </Link>
            </li>
            <li>
              <Link to="/contact" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                <button className={styles.mobileCta}>Get Started</button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
