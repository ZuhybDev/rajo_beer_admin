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
  Download,
  Trash2,
  FileText,
} from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { useRoleFromPath } from "@/lib/useRoleFromPath";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

const reportsData = [
  {
    id: 1,
    title: "National Tree Planting Report",
    type: "Trees",
    region: "All Regions",
    year: 2024,
    date: "2024-12-10",
    status: "Published",
  },
  {
    id: 2,
    title: "Donation Allocation Summary",
    type: "Donations",
    region: "Sanaag",
    year: 2023,
    date: "2023-11-22",
    status: "Published",
  },
  {
    id: 3,
    title: "NGO Performance Review",
    type: "NGOs",
    region: "Togdheer",
    year: 2024,
    date: "2024-10-05",
    status: "Draft",
  },
  {
    id: 4,
    title: "Climate Risk Assessment",
    type: "Climate",
    region: "Awdal",
    year: 2022,
    date: "2022-09-14",
    status: "Archived",
  },
];

export default function ReportPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredReports = reportsData.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(search.toLowerCase()) ||
      report.region.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      typeFilter === "all" || report.type === typeFilter;

    return matchesSearch && matchesType;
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
        <div className="mb-[10] flex items-center justify-between">
  <div>
    <h2 className="text-2xl font-bold">Reports</h2>
    <p className="text-muted-foreground">
      Official reports 
    </p>
  </div>

  <Button
    onClick={() => router.push(`#`)}
    className="flex items-center gap-2"
  >
    <Plus className="w-4 h-4" />
    Add Report
  </Button>
</div>


        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-[20]">
          <Input
            placeholder="Search by title or region..."
            className="sm:max-w-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="flex gap-2">
            {["all", "Trees", "Climate"].map((type) => (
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

        {/* Reports Table */}
        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Year</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium flex items-center gap-2">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    {report.title}
                  </TableCell>

                  <TableCell>{report.type}</TableCell>
                  <TableCell>{report.region}</TableCell>
                  <TableCell>{report.year}</TableCell>
                  <TableCell>{report.date}</TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        report.status === "Published"
                          ? "default"
                          : report.status === "Draft"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {report.status}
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
