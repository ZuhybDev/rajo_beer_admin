"use client";

import { useState } from "react";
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
  CheckCircle,
  XCircle,
  Clock,
  Eye,
} from "lucide-react";

const ngoProjects = [
  {
    id: 1,
    ngo: "Green Future NGO",
    project: "Reforestation of Sanaag Hills",
    region: "Sanaag",
    budget: "$45,000",
    submittedDate: "2024-12-05",
    status: "pending",
  },
  {
    id: 2,
    ngo: "Eco Life",
    project: "Community Tree Nurseries",
    region: "Awdal",
    budget: "$18,000",
    submittedDate: "2024-11-28",
    status: "approved",
  },
  {
    id: 3,
    ngo: "Water & Earth",
    project: "Drought-Resilient Agroforestry",
    region: "Togdheer",
    budget: "$32,000",
    submittedDate: "2024-11-20",
    status: "rejected",
  },
];

function getStatusBadge(status: string) {
  if (status === "approved")
    return <Badge className="bg-drought-low">Approved</Badge>;
  if (status === "rejected")
    return <Badge className="bg-drought-high">Rejected</Badge>;
  return <Badge variant="secondary">Pending</Badge>;
}

export default function GovernmentProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader title="Government Dashboard" />

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-[calc(100vh-64px)] border-r bg-background">
          <Sidebar role="government" />
        </aside>

        {/* Main */}
        <main className="flex-1 px-6 py-6 space-y-6">
          {/* Page Header */}
          <div>
            <h2 className="text-2xl font-bold">NGO Project Approvals</h2>
            <p className="text-muted-foreground">
              Review, approve, or reject NGO-submitted projects
            </p>
          </div>

          {/* Summary Cards */}
          <div className="grid sm:grid-cols-3 gap-4">
            <Card className="bg-drought-low/10 border-drought-low/30">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-8 h-8 text-drought-low" />
                  <div>
                    <p className="text-2xl font-bold">28</p>
                    <p className="text-sm text-muted-foreground">Approved</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-drought-medium/10 border-drought-medium/30">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-drought-medium" />
                  <div>
                    <p className="text-2xl font-bold">2</p>
                    <p className="text-sm text-muted-foreground">Pending</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-drought-high/10 border-drought-high/30">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <XCircle className="w-8 h-8 text-drought-high" />
                  <div>
                    <p className="text-2xl font-bold">5</p>
                    <p className="text-sm text-muted-foreground">Rejected</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Projects Table */}
          <Card>
            <CardHeader>
              <CardTitle>Project Applications</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 font-medium">NGO</th>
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
                        <td className="py-3 font-medium">{project.ngo}</td>
                        <td className="py-3">{project.project}</td>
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
                          {project.status === "pending" ? (
                            <div className="flex gap-2 justify-end">
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-7 text-drought-low border-drought-low hover:bg-drought-low/10"
                              >
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Approve
                              </Button>

                              <Button
                                size="sm"
                                variant="outline"
                                className="h-7 text-drought-high border-drought-high hover:bg-drought-high/10"
                              >
                                <XCircle className="w-3 h-3 mr-1" />
                                Reject
                              </Button>
                            </div>
                          ) : (
                            <Button size="sm" variant="ghost" className="h-7">
                              <Eye className="w-3 h-3 mr-1" />
                              View
                            </Button>
                          )}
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
