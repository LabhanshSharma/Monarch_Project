import type { Route } from "./+types/admin.settings";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { AdminLayout } from "~/components/admin-layout";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Settings - Monarch Admin" }];
}

export default function AdminSettings() {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuth = localStorage.getItem("adminAuth");
    if (!isAuth) {
      navigate("/admin/login");
    }
  }, [navigate]);

  return (
    <AdminLayout title="Settings">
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
        <p style={{ color: "var(--color-neutral-10)" }}>Settings - Account, company info, and website management</p>
      </div>
    </AdminLayout>
  );
}
