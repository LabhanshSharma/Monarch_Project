import type { Route } from "./+types/admin.analytics";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { AdminLayout } from "~/components/admin-layout";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Analytics - Monarch Admin" }];
}

export default function AdminAnalytics() {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuth = localStorage.getItem("adminAuth");
    if (!isAuth) {
      navigate("/admin/login");
    }
  }, [navigate]);

  return (
    <AdminLayout title="Analytics & Reports">
      <div
        style={{
          background: "white",
          padding: "var(--space-6)",
          borderRadius: "var(--radius-4)",
          boxShadow: "var(--shadow-2)",
          textAlign: "center",
          minHeight: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p style={{ color: "var(--color-neutral-10)" }}>
          Analytics dashboard - Revenue trends, project metrics, and performance reports
        </p>
      </div>
    </AdminLayout>
  );
}
