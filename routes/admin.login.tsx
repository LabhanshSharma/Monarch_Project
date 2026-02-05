import type { Route } from "./+types/admin.login";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Crown } from "lucide-react";
import styles from "./admin.login.module.css";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Admin Login - Monarch" }];
}

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Simple authentication (demo purposes)
    if (email === "admin@monarchcontent.com" && password === "admin123") {
      localStorage.setItem("adminAuth", "true");
      if (remember) {
        localStorage.setItem("adminRemember", "true");
      }
      navigate("/admin/dashboard");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.loginCard}>
        <div className={styles.logo}>
          <Crown className={styles.logoIcon} />
          <span className={styles.logoText}>MONARCH</span>
        </div>

        <h1 className={styles.title}>Admin Login</h1>
        <p className={styles.subtitle}>Access your dashboard</p>

        {error && <div className={styles.error}>{error}</div>}

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              placeholder="admin@monarchcontent.com"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input}
              placeholder="Enter your password"
              required
            />
          </div>

          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className={styles.checkbox}
            />
            Remember me
          </label>

          <button type="submit" className={styles.submitButton}>
            Sign In
          </button>
        </form>

        <div className={styles.backLink}>
          <a href="/">← Back to website</a>
        </div>

        <div
          style={{
            marginTop: "var(--space-5)",
            padding: "var(--space-3)",
            background: "var(--color-neutral-2)",
            borderRadius: "var(--radius-3)",
            fontSize: "var(--font-size-0)",
            textAlign: "center",
          }}
        >
          <strong>Demo Credentials:</strong>
          <br />
          Email: admin@monarchcontent.com
          <br />
          Password: admin123
        </div>
      </div>
    </div>
  );
}
