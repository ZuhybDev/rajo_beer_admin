"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { DroughtLegend } from "@/components/drought-legend";
import { StatCard } from "@/components/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Building2,
  DollarSign,
  AlertTriangle,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  Bell,
  MapPin,
  Shield,
  Leaf,
} from "lucide-react";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Line,
  LineChart,
  Legend,
} from "recharts";
import { Sidebar } from "@/components/sidebar";
import { useRoleFromPath } from "@/lib/useRoleFromPath";
import { Input } from "@/components/ui/input";
import Map from "@/components/Map";
import TreesPage from "@/components/RegionsTable";

const ngoProjects = [
  {
    id: 1,
    ngo: "Water Aid Somaliland",
    project: "Togdheer Water Tanks",
    budget: "$45,000",
    region: "Togdheer",
    status: "approved",
    submittedDate: "Nov 15, 2024",
  },
  {
    id: 2,
    ngo: "Green Horn of Africa",
    project: "Sanaag Reforestation",
    budget: "$28,000",
    region: "Sanaag",
    status: "pending",
    submittedDate: "Dec 5, 2024",
  },
  {
    id: 3,
    ngo: "Relief International",
    project: "Emergency Food Aid",
    budget: "$65,000",
    region: "Multiple",
    status: "pending",
    submittedDate: "Dec 8, 2024",
  },
  {
    id: 4,
    ngo: "Local Health Initiative",
    project: "Mobile Clinics",
    budget: "$35,000",
    region: "Sool",
    status: "rejected",
    submittedDate: "Nov 28, 2024",
  },
];

const donationTrend = [
  { month: "Jul", local: 45000, international: 25000 },
  { month: "Aug", local: 52000, international: 32000 },
  { month: "Sep", local: 48000, international: 28000 },
  { month: "Oct", local: 65000, international: 45000 },
  { month: "Nov", local: 78000, international: 55000 },
  { month: "Dec", local: 92000, international: 68000 },
];

const regionData = [
  { region: "Awdal", risk: 25, projects: 4, trees: 12000 },
  { region: "Maroodi Jeex", risk: 20, projects: 8, trees: 25000 },
  { region: "Togdheer", risk: 65, projects: 6, trees: 15000 },
  { region: "Sahil", risk: 30, projects: 2, trees: 5000 },
  { region: "Sanaag", risk: 85, projects: 5, trees: 8000 },
  { region: "Sool", risk: 55, projects: 3, trees: 7000 },
];

export default function GovernmentDashboard() {
  const [alertMessage, setAlertMessage] = useState("");
  const [alertRegions, setAlertRegions] = useState<string[]>([]);
  const [alertLevel, setAlertLevel] = useState<"low" | "medium" | "high">(
    "medium"
  );

  const regions = [
    "Awdal",
    "Maroodi Jeex",
    "Togdheer",
    "Sahil",
    "Sanaag",
    "Sool",
  ];

  const toggleRegion = (region: string) => {
    setAlertRegions((prev) =>
      prev.includes(region)
        ? prev.filter((r) => r !== region)
        : [...prev, region]
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-drought-low text-white">
            <CheckCircle className="w-3 h-3 mr-1" />
            Approved
          </Badge>
        );
      case "pending":
        return (
          <Badge variant="outline">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        );
      case "rejected":
        return (
          <Badge variant="destructive">
            <XCircle className="w-3 h-3 mr-1" />
            Rejected
          </Badge>
        );
    }
  };
  const role = useRoleFromPath();
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        title={role === "government" ? "Government Dashboard" : "NGO Dashboard"}
      />
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 hidden md:block lg:block min-h-[calc(100vh-64px)] border-r bg-background">
          <Sidebar role={role} />
        </aside>

        <main className="flex-1 px-6 py-6 ">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">
              Super Admin Access
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard
              title="Active NGOs"
              value="45"
              subtitle="Registered organizations"
              icon={Building2}
            />
            <StatCard
              title="Total Donations"
              value="$425K"
              subtitle="This quarter"
              icon={DollarSign}
              trend={{ value: 28, label: "vs last quarter" }}
              variant="low"
            />
            <StatCard
              title="Pending Approvals"
              value="2"
              subtitle="Projects awaiting review"
              icon={Clock}
              variant="medium"
            />
            <StatCard
              title="High Risk Regions"
              value="2"
              subtitle="Sanaag, Togdheer"
              icon={AlertTriangle}
              variant="high"
            />
          </div>
          {/* change into sidebar */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid">
              <TabsTrigger
                value="overview"
                className="text-xs sm:text-sm lg:text-base"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger
                className="text-xs sm:text-sm lg:text-base"
                value="projects"
              >
                NGO Projects
              </TabsTrigger>
              <TabsTrigger
                className="text-xs sm:text-sm lg:text-base"
                value="donations"
              >
                Donations
              </TabsTrigger>
              <TabsTrigger
                className="text-xs sm:text-sm lg:text-base"
                value="alerts"
              >
                Alerts
              </TabsTrigger>
              <TabsTrigger
                className="text-xs sm:text-sm lg:text-base"
                value="plant"
              >
                Plant
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2 ">
                <div>
                  <h2 className="text-2xl font-bold">Regional Overview</h2>
                  <p className="text-muted-foreground">
                    Drought risk heatmap and tree statistics
                  </p>
                </div>
                <DroughtLegend />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Region Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 font-medium">Region</th>
                          <th className="text-left py-3 font-medium">Trees</th>
                          <th className="text-left py-3 font-medium">
                            Risk Level
                          </th>
                          <th className="text-left py-3 font-medium">
                            Active Projects
                          </th>
                          <th className="text-right py-3 font-medium">
                            Status
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {regionData.map((region) => (
                          <tr
                            key={region.region}
                            className="border-b border-border"
                          >
                            <td className="py-3 font-medium">
                              {region.region}
                            </td>
                            <td className="py-3 text-muted-foreground">
                              {region.trees.toLocaleString()}
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <div
                                  className={`w-2 h-2 rounded-full ${
                                    region.risk >= 70
                                      ? "bg-drought-high"
                                      : region.risk >= 40
                                      ? "bg-drought-medium"
                                      : "bg-drought-low"
                                  }`}
                                />
                                <span>{region.risk}%</span>
                              </div>
                            </td>
                            <td className="py-3">{region.projects}</td>
                            <td className="py-3 text-right">
                              <Badge
                                variant={
                                  region.risk >= 70
                                    ? "destructive"
                                    : region.risk >= 40
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {region.risk >= 70
                                  ? "Critical"
                                  : region.risk >= 40
                                  ? "Warning"
                                  : "Normal"}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* NGO Projects Tab */}
            <TabsContent
              value="projects"
              className="h-full flex flex-col space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg md:text-2xl font-bold tracking-tight">
                    NGO Project Approvals
                  </h2>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    Review and manage NGO projects
                  </p>
                </div>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
                <Card className="min-w-[140px] flex-1 bg-drought-low/10 border-drought-low/30">
                  <CardContent className="p-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-2xl font-bold">28</p>
                      <p className="text-[10px] md:text-xs text-muted-foreground font-medium uppercase">
                        Approved
                      </p>
                    </div>
                    <CheckCircle className="h-6 w-6 text-drought-low" />
                  </CardContent>
                </Card>

                <Card className="min-w-[140px] flex-1 bg-drought-medium/10 border-drought-medium/30">
                  <CardContent className="p-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-2xl font-bold">2</p>
                      <p className="text-[10px] md:text-xs text-muted-foreground font-medium uppercase">
                        Pending
                      </p>
                    </div>
                    <Clock className="h-6 w-6 text-drought-medium" />
                  </CardContent>
                </Card>

                <Card className="min-w-[140px] flex-1 bg-drought-high/10 border-drought-high/30">
                  <CardContent className="p-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-2xl font-bold">5</p>
                      <p className="text-[10px] md:text-xs text-muted-foreground font-medium uppercase">
                        Rejected
                      </p>
                    </div>
                    <XCircle className="h-6 w-6 text-drought-high" />
                  </CardContent>
                </Card>
              </div>

              <Card className="flex-1 overflow-hidden flex flex-col min-h-0">
                <CardHeader className="py-3 px-4 border-b">
                  <CardTitle className="text-base md:text-lg">
                    Project Applications
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 overflow-auto flex-1">
                  <table className="w-full text-sm text-left min-w-[600px]">
                    <thead className="text-muted-foreground bg-muted/50 sticky top-0 z-10">
                      <tr>
                        <th className="p-3 font-medium whitespace-nowrap">
                          NGO
                        </th>
                        <th className="p-3 font-medium whitespace-nowrap">
                          Project
                        </th>
                        <th className="p-3 font-medium whitespace-nowrap">
                          Region
                        </th>
                        <th className="p-3 font-medium whitespace-nowrap">
                          Budget
                        </th>
                        <th className="p-3 font-medium whitespace-nowrap">
                          Submitted
                        </th>
                        <th className="p-3 font-medium whitespace-nowrap">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {ngoProjects.map((project) => (
                        <tr
                          key={project.id}
                          className="hover:bg-muted/50 transition-colors"
                        >
                          <td className="p-3 font-medium">{project.ngo}</td>
                          <td
                            className="p-3 max-w-[150px] truncate"
                            title={project.project}
                          >
                            {project.project}
                          </td>
                          <td className="p-3 text-muted-foreground">
                            {project.region}
                          </td>
                          <td className="p-3">{project.budget}</td>
                          <td className="p-3 text-muted-foreground">
                            {project.submittedDate}
                          </td>
                          <td className="p-3">
                            {getStatusBadge(project.status)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Donations Tab */}
            <TabsContent value="donations" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Donation Tracking</h2>
                <p className="text-muted-foreground">
                  National donation overview
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  title="Total This Year"
                  value="$1.2M"
                  icon={DollarSign}
                  variant="low"
                />
                <StatCard title="Local Donors" value="3,450" icon={Users} />
                <StatCard
                  title="International"
                  value="$485K"
                  subtitle="40% of total"
                  icon={Building2}
                />
                <StatCard
                  title="Avg. Donation"
                  value="$85"
                  icon={DollarSign}
                  trend={{ value: 12, label: "vs last month" }}
                />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Donation Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={donationTrend}>
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v) => `$${v / 1000}k`}
                      />
                      <Tooltip
                        formatter={(value) => [
                          `$${value.toLocaleString()}`,
                          "",
                        ]}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="local"
                        stroke="var(--color-primary)"
                        strokeWidth={2}
                        dot={false}
                        name="Local"
                      />
                      <Line
                        type="monotone"
                        dataKey="international"
                        stroke="var(--color-drought-medium)"
                        strokeWidth={2}
                        dot={false}
                        name="International"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Top Donors</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          name: "Dahabshiil Group",
                          amount: "$125,000",
                          type: "Corporate",
                        },
                        {
                          name: "USAID",
                          amount: "$95,000",
                          type: "International",
                        },
                        {
                          name: "Somaliland Diaspora Fund",
                          amount: "$78,000",
                          type: "Community",
                        },
                        {
                          name: "World Bank",
                          amount: "$65,000",
                          type: "International",
                        },
                        {
                          name: "Local Business Coalition",
                          amount: "$42,000",
                          type: "Corporate",
                        },
                      ].map((donor, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between py-2 border-b border-border last:border-0"
                        >
                          <div>
                            <p className="font-medium">{donor.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {donor.type}
                            </p>
                          </div>
                          <span className="font-semibold">{donor.amount}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Allocation by Region
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { region: "Sanaag", amount: "$185,000", percent: 35 },
                        { region: "Togdheer", amount: "$145,000", percent: 28 },
                        { region: "Sool", amount: "$95,000", percent: 18 },
                        { region: "Awdal", amount: "$52,000", percent: 10 },
                        { region: "Others", amount: "$48,000", percent: 9 },
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-sm mb-1">
                            <span>{item.region}</span>
                            <span className="text-muted-foreground">
                              {item.amount}
                            </span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${item.percent}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Alerts Tab */}
            <TabsContent value="alerts" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Regional Alerts</h2>
                <p className="text-muted-foreground">
                  Issue emergency alerts to regions
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Issue New Alert</CardTitle>
                    <CardDescription>
                      Send emergency notifications to selected regions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Alert Level</Label>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant={alertLevel === "low" ? "default" : "outline"}
                          className={
                            alertLevel === "low"
                              ? "bg-drought-low hover:bg-drought-low/90"
                              : ""
                          }
                          onClick={() => setAlertLevel("low")}
                        >
                          Low
                        </Button>
                        <Button
                          size="sm"
                          variant={
                            alertLevel === "medium" ? "default" : "outline"
                          }
                          className={
                            alertLevel === "medium"
                              ? "bg-drought-medium hover:bg-drought-medium/90"
                              : ""
                          }
                          onClick={() => setAlertLevel("medium")}
                        >
                          Medium
                        </Button>
                        <Button
                          size="sm"
                          variant={
                            alertLevel === "high" ? "default" : "outline"
                          }
                          className={
                            alertLevel === "high"
                              ? "bg-drought-high hover:bg-drought-high/90"
                              : ""
                          }
                          onClick={() => setAlertLevel("high")}
                        >
                          High
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Target Regions</Label>
                      <div className="flex flex-wrap gap-2">
                        {regions.map((region) => (
                          <Button
                            key={region}
                            size="sm"
                            variant={
                              alertRegions.includes(region)
                                ? "default"
                                : "outline"
                            }
                            onClick={() => toggleRegion(region)}
                          >
                            <MapPin className="w-3 h-3 mr-1" />
                            {region}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="alert-message">Alert Message</Label>
                      <Textarea
                        id="alert-message"
                        placeholder="Enter emergency alert message..."
                        value={alertMessage}
                        onChange={(e) => setAlertMessage(e.target.value)}
                        rows={4}
                      />
                    </div>

                    <Button
                      className="w-full"
                      disabled={!alertMessage || alertRegions.length === 0}
                    >
                      <Bell className="w-4 h-4 mr-2" />
                      Issue Alert
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Active Alerts</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      {
                        level: "high",
                        regions: ["Sanaag"],
                        message:
                          "Critical drought conditions. Emergency water distribution in progress.",
                        date: "Dec 9, 2024",
                      },
                      {
                        level: "medium",
                        regions: ["Togdheer", "Sool"],
                        message:
                          "Moderate drought risk. Residents advised to conserve water.",
                        date: "Dec 7, 2024",
                      },
                      {
                        level: "low",
                        regions: ["Awdal"],
                        message: "Seasonal advisory: Prepare for dry season.",
                        date: "Dec 1, 2024",
                      },
                    ].map((alert, i) => (
                      <div
                        key={i}
                        className={`p-4 rounded-lg border ${
                          alert.level === "high"
                            ? "bg-drought-high/10 border-drought-high/30"
                            : alert.level === "medium"
                            ? "bg-drought-medium/10 border-drought-medium/30"
                            : "bg-drought-low/10 border-drought-low/30"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <AlertTriangle
                              className={`w-4 h-4 ${
                                alert.level === "high"
                                  ? "text-drought-high"
                                  : alert.level === "medium"
                                  ? "text-drought-medium"
                                  : "text-drought-low"
                              }`}
                            />
                            <span className="font-medium capitalize">
                              {alert.level} Alert
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {alert.date}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {alert.message}
                        </p>
                        <div className="flex gap-1">
                          {alert.regions.map((r) => (
                            <Badge
                              key={r}
                              variant="secondary"
                              className="text-xs"
                            >
                              {r}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            {/* Plant Tab */}
            <TabsContent value="plant" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Plant Management</h2>
                <p className="text-muted-foreground">
                  Manage and track plant resources
                </p>
              </div>

              <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4">
                {[
                  {
                    title: "Tree Planting",
                    type: "Trees",
                    status: "completed",
                  },
                  {
                    title: "Seedling Care",
                    type: "Seedlings",
                    status: "in-progress",
                  },
                ].map((plant, i) => (
                  <Card key={i}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Leaf className="w-5 h-5 text-primary" />
                        </div>
                        <Badge
                          variant={
                            plant.status === "completed"
                              ? "default"
                              : plant.status === "in-progress"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {plant.status}
                        </Badge>
                      </div>
                      <h3 className="font-semibold">{plant.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {plant.type}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full mt-4 bg-transparent"
                      >
                        {plant.status === "completed"
                          ? "View Details"
                          : "Manage"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Add New Plant</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Plant Type</Label>
                      <select className="w-full h-10 px-3 rounded-md border border-input bg-background">
                        <option>Maroodi Jeh</option>
                        <option>Awdal</option>
                        <option>Saaxil</option>
                        <option>Salel</option>
                        <option>Sanaag</option>
                        <option>Sool</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label>Quantity</Label>
                      <Input type="number" placeholder="Enter quantity" />
                    </div>
                  </div>
                  <Button variant={"outline"}>Add Plant</Button>
                </CardContent>
              </Card>
              <Map />
              <TreesPage />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
