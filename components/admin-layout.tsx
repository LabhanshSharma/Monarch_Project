import { Link, useNavigate, useLocation } from "react-router";
import {
  Crown,
  LayoutDashboard,
  FolderKanban,
  Users,
  UsersRound,
  Calendar,
  BarChart3,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react";
import styles from "./admin-layout.module.css";

interface AdminLayoutProps {
  children: React.ReactNode;
  /**
   * The title displayed in the header
   * @important
   */
  title: string;
}

export function AdminLayout({ children, title }: AdminLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    localStorage.removeItem("adminRemember");
    navigate("/admin/login");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <Link to="/admin/dashboard" className={styles.logo}>
          <Crown className={styles.logoIcon} />
          <span className={styles.logoText}>MONARCH</span>
        </Link>

        <nav className={styles.nav}>
          <Link
            to="/admin/dashboard"
            className={`${styles.navLink} ${isActive("/admin/dashboard") ? styles.navLinkActive : ""}`}
          >
            <LayoutDashboard className={styles.navIcon} />
            Dashboard
          </Link>
          <Link
            to="/admin/projects"
            className={`${styles.navLink} ${isActive("/admin/projects") ? styles.navLinkActive : ""}`}
          >
            <FolderKanban className={styles.navIcon} />
            Projects
          </Link>
          <Link
            to="/admin/clients"
            className={`${styles.navLink} ${isActive("/admin/clients") ? styles.navLinkActive : ""}`}
          >
            <Users className={styles.navIcon} />
            Clients
          </Link>
          <Link to="/admin/team" className={`${styles.navLink} ${isActive("/admin/team") ? styles.navLinkActive : ""}`}>
            <UsersRound className={styles.navIcon} />
            Team Members
          </Link>
          <Link
            to="/admin/calendar"
            className={`${styles.navLink} ${isActive("/admin/calendar") ? styles.navLinkActive : ""}`}
          >
            <Calendar className={styles.navIcon} />
            Calendar
          </Link>
          <Link
            to="/admin/analytics"
            className={`${styles.navLink} ${isActive("/admin/analytics") ? styles.navLinkActive : ""}`}
          >
            <BarChart3 className={styles.navIcon} />
            Analytics
          </Link>
          <Link
            to="/admin/messages"
            className={`${styles.navLink} ${isActive("/admin/messages") ? styles.navLinkActive : ""}`}
          >
            <MessageSquare className={styles.navIcon} />
            Messages
          </Link>
          <Link
            to="/admin/settings"
            className={`${styles.navLink} ${isActive("/admin/settings") ? styles.navLinkActive : ""}`}
          >
            <Settings className={styles.navIcon} />
            Settings
          </Link>
        </nav>

        <button onClick={handleLogout} className={styles.logoutButton}>
          <LogOut className={styles.navIcon} />
          Logout
        </button>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.headerTitle}>{title}</h1>
        </header>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  );
}
