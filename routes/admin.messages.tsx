import type { Route } from "./+types/admin.messages";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { AdminLayout } from "~/components/admin-layout";
import { mockInquiries, type Inquiry } from "~/data/mock-data";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "~/components/ui/table/table";
import { Badge } from "~/components/ui/badge/badge";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Messages - Monarch Admin" }];
}

export default function AdminMessages() {
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  useEffect(() => {
    const isAuth = localStorage.getItem("adminAuth");
    if (!isAuth) {
      navigate("/admin/login");
      return;
    }

    const savedInquiries = localStorage.getItem("inquiries");
    setInquiries(savedInquiries ? JSON.parse(savedInquiries) : mockInquiries);
  }, [navigate]);

  return (
    <AdminLayout title="Messages & Inquiries">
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
              <TableHead>Email</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inquiries.map((inquiry) => (
              <TableRow key={inquiry.id}>
                <TableCell>{inquiry.name}</TableCell>
                <TableCell>{inquiry.email}</TableCell>
                <TableCell>{inquiry.service}</TableCell>
                <TableCell>{inquiry.budget}</TableCell>
                <TableCell>{inquiry.date}</TableCell>
                <TableCell>
                  <Badge>{inquiry.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
}
