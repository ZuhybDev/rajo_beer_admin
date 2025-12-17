"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { Sidebar } from "@/components/sidebar";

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
  Plus,
  AlertTriangle,
  Eye,
  Trash2,
} from "lucide-react";

const alertsData = [
  {
    id: 1,
    level: "High",
    regions: ["Sanaag"],
    message: "Critical drought conditions. Emergency water distribution.",
    date: "2024-12-09",
    status: "Active",
  },
  {
    id: 2,
    level: "Medium",
    regions: ["Togdheer", "Sool"],
    message: "Moderate drought risk. Water conservation advised.",
    date: "2024-12-07",
    status: "Active",
  },
  {
    id: 3,
    level: "Low",
    regions: ["Awdal"],
    message: "Seasonal advisory for dry season preparation.",
    date: "2024-12-01",
    status: "Archived",
  },
];

export default function AlertsPage() {
  const [search, setSearch] = useState("");

  const filteredAlerts = alertsData.filter(
    (alert) =>
      alert.message.toLowerCase().includes(search.toLowerCase()) ||
      alert.regions.join(", ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader title="Government Dashboard" />

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-[calc(100vh-64px)] border-r bg-background">
          <Sidebar role="government" />
        </aside>

        {/* Main */}
        <main className="flex-1 px-6 py-6">
          {/* Page Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Regional Alerts</h2>
              <p className="text-muted-foreground">
                Manage emergency and advisory alerts issued to regions
              </p>
            </div>

            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Alert
            </Button>
          </div>

          {/* Search */}
          <div className="mb-4">
            <Input
              placeholder="Search by region or message..."
              className="max-w-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Alerts Table */}
          <div className="rounded-lg border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Level</TableHead>
                  <TableHead>Regions</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredAlerts.map((alert) => (
                  <TableRow key={alert.id}>
                    <TableCell className="flex items-center gap-2">
                      <AlertTriangle
                        className={`w-4 h-4 ${
                          alert.level === "High"
                            ? "text-drought-high"
                            : alert.level === "Medium"
                            ? "text-drought-medium"
                            : "text-drought-low"
                        }`}
                      />
                      <span className="font-medium">{alert.level}</span>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {alert.regions.map((region) => (
                          <Badge key={region} variant="secondary">
                            {region}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>

                    <TableCell className="max-w-xs truncate">
                      {alert.message}
                    </TableCell>

                    <TableCell>{alert.date}</TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          alert.status === "Active"
                            ? "default"
                            : "outline"
                        }
                      >
                        {alert.status}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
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
