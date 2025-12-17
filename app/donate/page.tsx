"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { Sidebar } from "@/components/sidebar";
import { useRoleFromPath } from "@/lib/useRoleFromPath";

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
  Download,
  Trash2,
  DollarSign,
} from "lucide-react";

const donationsData = [
  {
    id: 1,
    donor: "Ahmed Hassan",
    amount: 250,
    currency: "USD",
    method: "Mobile Money",
    region: "Hargeisa",
    date: "2024-12-01",
    status: "Completed",
  },
  {
    id: 2,
    donor: "Amina Yusuf",
    amount: 100,
    currency: "USD",
    method: "Card",
    region: "Borama",
    date: "2024-11-20",
    status: "Pending",
  },
  {
    id: 3,
    donor: "Mohamed Ali",
    amount: 500,
    currency: "USD",
    method: "Bank Transfer",
    region: "Burco",
    date: "2024-10-15",
    status: "Completed",
  },
  {
    id: 4,
    donor: "Anonymous",
    amount: 50,
    currency: "USD",
    method: "Mobile Money",
    region: "Erigavo",
    date: "2024-09-02",
    status: "Failed",
  },
];

export default function DonationPage() {
  const role = useRoleFromPath();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredDonations = donationsData.filter((donation) => {
    const matchesSearch =
      donation.donor.toLowerCase().includes(search.toLowerCase()) ||
      donation.region.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || donation.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        title={role === "government" ? "Government Dashboard" : "NGO Dashboard"}
      />

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-[calc(100vh-64px)] border-r bg-background">
          <Sidebar role={role} />
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-6 py-6">
          {/* Page Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Donations</h2>
            <p className="text-muted-foreground">
              Track and manage financial contributions
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-6">
            <Input
              placeholder="Search donor or region..."
              className="sm:max-w-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="flex gap-2">
              {["all", "Completed", "Pending", "Failed"].map((status) => (
                <Button
                  key={status}
                  size="sm"
                  variant={statusFilter === status ? "default" : "outline"}
                  onClick={() => setStatusFilter(status)}
                >
                  {status === "all" ? "All" : status}
                </Button>
              ))}
            </div>
          </div>

          {/* Donations Table */}
          <div className="rounded-lg border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Donor</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredDonations.map((donation) => (
                  <TableRow key={donation.id}>
                    <TableCell className="font-medium">
                      {donation.donor}
                    </TableCell>

                    <TableCell className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4 text-muted-foreground" />
                      {donation.amount} {donation.currency}
                    </TableCell>

                    <TableCell>{donation.method}</TableCell>
                    <TableCell>{donation.region}</TableCell>
                    <TableCell>{donation.date}</TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          donation.status === "Completed"
                            ? "default"
                            : donation.status === "Pending"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {donation.status}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>

                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4" />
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
