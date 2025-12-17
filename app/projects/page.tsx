"use client";

import { DashboardHeader } from "@/components/dashboard-header";
import { Sidebar } from "@/components/sidebar";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  Plus,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  Loader,
} from "lucide-react";

const ngoProjects = [
  {
    id: 1,
    project: "Reforestation of Sanaag Hills",
    region: "Sanaag",
    budget: "$45,000",
    submittedDate: "2024-12-05",
    status: "pending",
  },
  {
    id: 2,
    project: "Community Tree Nurseries",
    region: "Awdal",
    budget: "$18,000",
    submittedDate: "2024-11-28",
    status: "approved",
  },
  {
    id: 3,
    project: "Agroforestry Pilot Program",
    region: "Togdheer",
    budget: "$22,000",
    submittedDate: "2024-10-10",
    status: "in_progress",
  },
  {
    id: 4,
    project: "Urban Green Zones",
    region: "Hargeisa",
    budget: "$12,000",
    submittedDate: "2024-08-18",
    status: "completed",
  },
  {
    id: 5,
    project: "Drought Recovery Trees",
    region: "Sool",
    budget: "$30,000",
    submittedDate: "2024-07-02",
    status: "rejected",
  },
];

function getStatusBadge(status: string) {
  switch (status) {
    case "approved":
      return (
        <Badge className="bg-drought-low flex items-center gap-1">
          <CheckCircle className="w-3 h-3" />
          Approved
        </Badge>
      );
    case "pending":
      return (
        <Badge variant="secondary" className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          Pending Review
        </Badge>
      );
    case "in_progress":
      return (
        <Badge className="bg-drought-medium flex items-center gap-1">
          <Loader className="w-3 h-3" />
          In Progress
        </Badge>
      );
    case "completed":
      return (
        <Badge className="bg-emerald-600 flex items-center gap-1">
          <CheckCircle className="w-3 h-3" />
          Completed
        </Badge>
      );
    case "rejected":
      return (
        <Badge className="bg-drought-high flex items-center gap-1">
          <XCircle className="w-3 h-3" />
          Rejected
        </Badge>
      );
    default:
      return null;
  }
}

export default function NGOProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader title="NGO Dashboard" />

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-[calc(100vh-64px)] border-r bg-background">
          <Sidebar role="ngo" />
        </aside>

        {/* Main */}
        <main className="flex-1 px-6 py-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">My Projects</h2>
              <p className="text-muted-foreground">
                Track approval status and progress of your submitted projects
              </p>
            </div>

            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Submit New Project
            </Button>
          </div>

          {/* Projects Table */}
          <Card>
            <CardHeader>
              <CardTitle>Project List</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 font-medium">Project</th>
                      <th className="text-left py-3 font-medium">Region</th>
                      <th className="text-left py-3 font-medium">Budget</th>
                      <th className="text-left py-3 font-medium">Submitted</th>
                      <th className="text-left py-3 font-medium">Status</th>
                      <th className="text-right py-3 font-medium">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {ngoProjects.map((project) => (
                      <tr
                        key={project.id}
                        className="border-b border-border"
                      >
                        <td className="py-3 font-medium">
                          {project.project}
                        </td>
                        <td className="py-3 text-muted-foreground">
                          {project.region}
                        </td>
                        <td className="py-3">{project.budget}</td>
                        <td className="py-3 text-muted-foreground">
                          {project.submittedDate}
                        </td>
                        <td className="py-3">
                          {getStatusBadge(project.status)}
                        </td>
                        <td className="py-3 text-right">
                          <Button size="sm" variant="ghost">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
