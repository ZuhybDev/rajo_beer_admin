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
  Pencil,
  Trash2,
  Users,
} from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { useRoleFromPath } from "@/lib/useRoleFromPath";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

const stakeholdersData = [
  {
    id: 1,
    name: "Green Roots NGO",
    type: "NGO",
    region: "Sanaag",
    email: "info@greenroots.org",
    status: "Active",
    joined: "2022-06-15",
  },
  {
    id: 2,
    name: "Ministry of Environment",
    type: "Government",
    region: "All Regions",
    email: "environment@gov.sl",
    status: "Active",
    joined: "2021-01-10",
  },
  {
    id: 3,
    name: "Somaliland Diaspora Fund",
    type: "Private",
    region: "Togdheer",
    email: "contact@sdf.org",
    status: "Inactive",
    joined: "2023-03-22",
  },
  {
    id: 4,
    name: "Awdal Community Council",
    type: "Community",
    region: "Awdal",
    email: "awdal.community@mail.com",
    status: "Active",
    joined: "2024-02-05",
  },
];

export default function StakaeholdersPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredStakeholders = stakeholdersData.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      typeFilter === "all" || s.type === typeFilter;

    return matchesSearch && matchesType;
  });
  const role = useRoleFromPath()
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader title={role === "government" ? "Government Dashboard" : "NGO Dashboard"} />
      <div className="flex">
    {/* Sidebar */}
    <aside className="w-64 min-h-[calc(100vh-64px)] border-r bg-background">
    <Sidebar role={role} />
    </aside>
      <main className="flex-1 px-[15] py-6">
      
        {/* Page Header */}

        <div className="mb-[10] flex items-center justify-between">
  <div>
    <h2 className="text-2xl font-bold">Reports</h2>
    <p className="text-muted-foreground">
    Organizations and partners involved in national programs
    </p>
  </div>

  <Button
    onClick={() => router.push(`#`)}
    className="flex items-center gap-2"
  >
    <Plus className="w-4 h-4" />
    Add Patner
  </Button>
</div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-[20]">
          <Input
            placeholder="Search by name or email..."
            className="sm:max-w-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="flex gap-2">
            {["all", "NGO", "Government", "Private", "Community"].map((type) => (
              <Button
                key={type}
                size="sm"
                variant={typeFilter === type ? "default" : "outline"}
                onClick={() => setTypeFilter(type)}
              >
                {type === "all" ? "All" : type}
              </Button>
            ))}
          </div>
        </div>

        {/* Stakeholders Table */}
        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Stakeholder</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Contact Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredStakeholders.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    {s.name}
                  </TableCell>

                  <TableCell>{s.type}</TableCell>
                  <TableCell>{s.region}</TableCell>
                  <TableCell>{s.email}</TableCell>

                  <TableCell>
                    <Badge
                      variant={s.status === "Active" ? "default" : "secondary"}
                    >
                      {s.status}
                    </Badge>
                  </TableCell>

                  <TableCell>{s.joined}</TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                      </Button>

                      <Button size="sm" variant="outline">
                        <Pencil className="w-4 h-4" />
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
