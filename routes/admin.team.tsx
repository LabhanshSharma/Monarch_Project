import type { Route } from "./+types/admin.team";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { AdminLayout } from "~/components/admin-layout";
import { mockTeamMembers, type TeamMember } from "~/data/mock-data";
import { Card, CardContent } from "~/components/ui/card/card";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Team Members - Monarch Admin" }];
}

export default function AdminTeam() {
  const navigate = useNavigate();
  const [team, setTeam] = useState<TeamMember[]>([]);

  useEffect(() => {
    const isAuth = localStorage.getItem("adminAuth");
    if (!isAuth) {
      navigate("/admin/login");
      return;
    }

    const savedTeam = localStorage.getItem("team");
    setTeam(savedTeam ? JSON.parse(savedTeam) : mockTeamMembers);
  }, [navigate]);

  return (
    <AdminLayout title="Team Members">
      <div
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "var(--space-5)" }}
      >
        {team.map((member) => (
          <Card key={member.id}>
            <CardContent style={{ padding: "var(--space-5)" }}>
              <img
                src={member.imageUrl}
                alt={member.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "var(--radius-3)",
                  marginBottom: "var(--space-4)",
                }}
              />
              <h3 style={{ fontSize: "var(--font-size-2)", fontWeight: 600, marginBottom: "var(--space-2)" }}>
                {member.role}
              </h3>
              <p style={{ color: "var(--color-neutral-10)", marginBottom: "var(--space-3)" }}>
                Active Projects: {member.activeProjects}
              </p>
              <p style={{ color: "var(--color-neutral-10)", marginBottom: "var(--space-3)" }}>
                Status: {member.availability}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
                {member.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    style={{
                      background: "var(--color-accent-3)",
                      color: "var(--color-accent-11)",
                      padding: "var(--space-1) var(--space-2)",
                      borderRadius: "var(--radius-2)",
                      fontSize: "var(--font-size-0)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AdminLayout>
  );
}
