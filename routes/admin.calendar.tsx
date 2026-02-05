import type { Route } from "./+types/admin.calendar";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { AdminLayout } from "~/components/admin-layout";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Calendar - Monarch Admin" }];
}

export default function AdminCalendar() {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuth = localStorage.getItem("adminAuth");
    if (!isAuth) {
      navigate("/admin/login");
    }
  }, [navigate]);

  return (
    <AdminLayout title="Content Calendar">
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
        <p style={{ color: "var(--color-neutral-10)" }}>Calendar view - Project deadlines and team schedules</p>
      </div>
    </AdminLayout>
  );
}
