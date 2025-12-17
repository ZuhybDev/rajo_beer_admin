"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Eye,
  Trash2,
  MailOpen,
  Mail,
} from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { useRoleFromPath } from "@/lib/useRoleFromPath";

const contactMessages = [
  {
    id: 1,
    name: "Ahmed Hassan",
    email: "ahmed@gmail.com",
    subject: "Tree planting in Sanaag",
    message:
      "We would like to collaborate on a community tree planting initiative...",
    date: "2024-12-10",
    status: "unread",
  },
  {
    id: 2,
    name: "Maryan Ali",
    email: "maryan@yahoo.com",
    subject: "Donation transparency",
    message:
      "Can you provide more information about how donations are allocated?",
    date: "2024-12-08",
    status: "read",
  },
  {
    id: 3,
    name: "NGO Green Roots",
    email: "info@greenroots.org",
    subject: "Partnership request",
    message:
      "We are interested in partnering with the ministry for reforestation...",
    date: "2024-12-05",
    status: "unread",
  },
];

export default function ContactPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredMessages = contactMessages.filter((msg) => {
    const matchesSearch =
      msg.name.toLowerCase().includes(search.toLowerCase()) ||
      msg.email.toLowerCase().includes(search.toLowerCase()) ||
      msg.subject.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || msg.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const role = useRoleFromPath()
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader  title={role === "government" ? "Government Dashboard" : "NGO Dashboard"} />
      <div className="flex">
    {/* Sidebar */}
    <aside className="w-64 min-h-[calc(100vh-64px)] border-r bg-background">
    <Sidebar role={role} />
    </aside>
      <main className="flex-1 px-[15] py-6">
        {/* Page Header */}
        <div className="mb-[10]">
          <h2 className="text-2xl font-bold">Contact Messages</h2>
          <p className="text-muted-foreground">
            Messages submitted by citizens, NGOs, and partners
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-[20]">
          <Input
            placeholder="Search by name, email, or subject..."
            className="sm:max-w-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="flex gap-2">
            <Button
              size="sm"
              variant={statusFilter === "all" ? "default" : "outline"}
              onClick={() => setStatusFilter("all")}
            >
              All
            </Button>
            <Button
              size="sm"
              variant={statusFilter === "unread" ? "default" : "outline"}
              onClick={() => setStatusFilter("unread")}
            >
              Unread
            </Button>
            <Button
              size="sm"
              variant={statusFilter === "read" ? "default" : "outline"}
              onClick={() => setStatusFilter("read")}
            >
              Read
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredMessages.map((msg) => (
                <TableRow key={msg.id}>
                  <TableCell className="font-medium">
                    {msg.name}
                  </TableCell>

                  <TableCell>{msg.email}</TableCell>

                  <TableCell>{msg.subject}</TableCell>

                  <TableCell className="max-w-xs truncate text-muted-foreground">
                    {msg.message}
                  </TableCell>

                  <TableCell>{msg.date}</TableCell>

                  <TableCell>
                    <Badge
                      variant={msg.status === "unread" ? "default" : "secondary"}
                    >
                      {msg.status === "unread" ? "Unread" : "Read"}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                      </Button>

                      <Button size="sm" variant="outline">
                        {msg.status === "unread" ? (
                          <MailOpen className="w-4 h-4" />
                        ) : (
                          <Mail className="w-4 h-4" />
                        )}
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        className="text-destructive border-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
      </div>
    </div>
  );
}
