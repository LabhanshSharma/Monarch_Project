import type { Route } from "./+types/admin.clients";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { AdminLayout } from "~/components/admin-layout";
import { mockClients, type Client } from "~/data/mock-data";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "~/components/ui/table/table";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Clients - Monarch Admin" }];
}

export default function AdminClients() {
  const navigate = useNavigate();
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    const isAuth = localStorage.getItem("adminAuth");
    if (!isAuth) {
      navigate("/admin/login");
      return;
    }

    const savedClients = localStorage.getItem("clients");
    setClients(savedClients ? JSON.parse(savedClients) : mockClients);
  }, [navigate]);

  return (
    <AdminLayout title="Clients Management">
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
              <TableHead>Name</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Total Projects</TableHead>
              <TableHead>Total Revenue</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.map((client) => (
              <TableRow key={client.id}>
                <TableCell>{client.name}</TableCell>
                <TableCell>{client.company}</TableCell>
                <TableCell>{client.email}</TableCell>
                <TableCell>{client.phone}</TableCell>
                <TableCell>{client.totalProjects}</TableCell>
                <TableCell>₹{client.totalRevenue.toLocaleString()}</TableCell>
                <TableCell>{client.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
}
