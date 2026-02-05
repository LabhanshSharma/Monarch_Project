import type { Route } from "./+types/admin.dashboard";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { FolderKanban, Users, DollarSign, TrendingUp, Bell, CheckCircle, Mail, Plus } from "lucide-react";
import { AdminLayout } from "~/components/admin-layout";
import styles from "./admin.dashboard.module.css";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Dashboard - Monarch Admin" }];
}

export default function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuth = localStorage.getItem("adminAuth");
    if (!isAuth) {
      navigate("/admin/login");
    }
  }, [navigate]);

  return (
    <AdminLayout title="Dashboard">
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statLabel}>Active Projects</span>
            <FolderKanban className={styles.statIcon} />
          </div>
          <div className={styles.statValue}>25</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statLabel}>Pending Inquiries</span>
            <Mail className={styles.statIcon} />
          </div>
          <div className={styles.statValue}>12</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statLabel}>This Month Revenue</span>
            <DollarSign className={styles.statIcon} />
          </div>
          <div className={styles.statValue}>₹5.5L</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statLabel}>Team Utilization</span>
            <TrendingUp className={styles.statIcon} />
          </div>
          <div className={styles.statValue}>85%</div>
        </div>
      </div>

      <div className={styles.activitySection}>
        <h2 className={styles.sectionTitle}>Recent Activity</h2>
        <div className={styles.activityList}>
          <div className={styles.activityItem}>
            <Bell className={styles.activityIcon} />
            <div className={styles.activityContent}>
              <div className={styles.activityText}>New inquiry from Amit Kumar</div>
              <div className={styles.activityTime}>2 hours ago</div>
            </div>
          </div>

          <div className={styles.activityItem}>
            <CheckCircle className={styles.activityIcon} />
            <div className={styles.activityContent}>
              <div className={styles.activityText}>Project "Fashion Brand Campaign" delivered</div>
              <div className={styles.activityTime}>5 hours ago</div>
            </div>
          </div>

          <div className={styles.activityItem}>
            <DollarSign className={styles.activityIcon} />
            <div className={styles.activityContent}>
              <div className={styles.activityText}>Payment received: ₹50,000</div>
              <div className={styles.activityTime}>1 day ago</div>
            </div>
          </div>

          <div className={styles.activityItem}>
            <Users className={styles.activityIcon} />
            <div className={styles.activityContent}>
              <div className={styles.activityText}>New team member added</div>
              <div className={styles.activityTime}>2 days ago</div>
            </div>
          </div>
        </div>

        <div className={styles.quickActions}>
          <button className={styles.actionButton} onClick={() => navigate("/admin/projects")}>
            <Plus size={20} />
            Create New Project
          </button>
          <button className={styles.actionButton} onClick={() => navigate("/admin/clients")}>
            <Plus size={20} />
            Add Client
          </button>
          <button className={styles.actionButton} onClick={() => navigate("/admin/calendar")}>
            View Calendar
          </button>
          <button className={styles.actionButton} onClick={() => navigate("/admin/messages")}>
            Check Messages
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
