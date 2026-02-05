import type { Route } from "./+types/admin.projects";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { AdminLayout } from "~/components/admin-layout";
import { mockProjects, type Project } from "~/data/mock-data";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "~/components/ui/table/table";
import { Badge } from "~/components/ui/badge/badge";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Projects - Monarch Admin" }];
}

export default function AdminProjects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const isAuth = localStorage.getItem("adminAuth");
    if (!isAuth) {
      navigate("/admin/login");
      return;
    }

    // Load projects from localStorage or use mock data
    const savedProjects = localStorage.getItem("projects");
    setProjects(savedProjects ? JSON.parse(savedProjects) : mockProjects);
  }, [navigate]);

  const getStatusColor = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case "active":
        return "default";
      case "completed":
        return "default";
      case "in-review":
        return "default";
      default:
        return "default";
    }
  };

  return (
    <AdminLayout title="Projects Management">
      <div
        style={{
          background: "white",
          padding: "var(--space-6)",
          borderRadius: "var(--radius-4)",
          boxShadow: "var(--shadow-2)",
        }}
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project Name</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead>Progress</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell>{project.name}</TableCell>
                <TableCell>{project.client}</TableCell>
                <TableCell>{project.category}</TableCell>
                <TableCell>
                  <Badge variant={getStatusColor(project.status)}>{project.status}</Badge>
                </TableCell>
                <TableCell>{project.deadline}</TableCell>
                <TableCell>{project.progress}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
}
