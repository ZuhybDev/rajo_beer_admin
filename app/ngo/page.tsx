"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  FolderKanban,
  MessageSquare,
  DollarSign,
  FileText,
  Send,
  Users,
  TreePine,
  Droplets,
  Package,
  CheckCircle,
  Clock,
  AlertCircle,
  Leaf,
} from "lucide-react";
import Map from "@/components/Map";
import TreesPage from "@/components/RegionsTable";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Sidebar } from "@/components/sidebar";
import { useRoleFromPath } from "@/lib/useRoleFromPath";

const projects = [
  {
    id: 1,
    name: "Togdheer Water Tanks",
    type: "water",
    status: "active",
    progress: 75,
    budget: "$45,000",
    spent: "$33,750",
    beneficiaries: 2500,
    region: "Togdheer",
  },
  {
    id: 2,
    name: "Sanaag Tree Planting",
    type: "trees",
    status: "active",
    progress: 40,
    budget: "$12,000",
    spent: "$4,800",
    beneficiaries: 800,
    region: "Sanaag",
  },
  {
    id: 3,
    name: "Emergency Relief - Burco",
    type: "relief",
    status: "completed",
    progress: 100,
    budget: "$28,000",
    spent: "$27,500",
    beneficiaries: 3200,
    region: "Togdheer",
  },
  {
    id: 4,
    name: "Awdal Borehole Repair",
    type: "water",
    status: "pending",
    progress: 0,
    budget: "$8,500",
    spent: "$0",
    beneficiaries: 450,
    region: "Awdal",
  },
];

const donationData = [
  { month: "Jan", amount: 12500 },
  { month: "Feb", amount: 18000 },
  { month: "Mar", amount: 22000 },
  { month: "Apr", amount: 35000 },
  { month: "May", amount: 28000 },
  { month: "Jun", amount: 42000 },
];

const donationSources = [
  { name: "Individual", value: 45000, color: "var(--color-primary)" },
  { name: "Corporate", value: 35000, color: "var(--color-drought-medium)" },
  { name: "Government", value: 55000, color: "var(--color-drought-low)" },
  { name: "International", value: 22500, color: "var(--color-chart-4)" },
];

export default function NGODashboard() {
  const [smsMessage, setSmsMessage] = useState("");
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);

  const regions = [
    "Awdal",
    "Maroodi Jeex",
    "Togdheer",
    "Sahil",
    "Sanaag",
    "Sool",
  ];

  const toggleRegion = (region: string) => {
    setSelectedRegions((prev) =>
      prev.includes(region)
        ? prev.filter((r) => r !== region)
        : [...prev, region]
    );
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <Clock className="w-4 h-4 text-drought-medium" />;
      case "completed":
        return <CheckCircle className="w-4 h-4 text-drought-low" />;
      case "pending":
        return <AlertCircle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "water":
        return <Droplets className="w-4 h-4" />;
      case "trees":
        return <TreePine className="w-4 h-4" />;
      case "relief":
        return <Package className="w-4 h-4" />;
    }
  };
  const role = useRoleFromPath();
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        title={role === "government" ? "Government Dashboard" : "NGO Dashboard"}
      />

      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 min-h-[calc(100vh-64px)] lg:border-r bg-background">
          <Sidebar role={role} />
        </aside>
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard
              title="Active Projects"
              value="2"
              subtitle="In progress"
              icon={FolderKanban}
              variant="medium"
            />
            <StatCard
              title="Total Budget"
              value="$93,500"
              subtitle="Across all projects"
              icon={DollarSign}
              variant="default"
            />
            <StatCard
              title="Beneficiaries"
              value="6,950"
              subtitle="People reached"
              icon={Users}
              variant="low"
            />
            <StatCard
              title="SMS Sent"
              value="12,450"
              subtitle="This month"
              icon={MessageSquare}
            />
          </div>

          <Tabs defaultValue="projects" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid">
              <TabsTrigger value="projects">Projects</TabsTrigger>
              {/* <TabsTrigger value="sms">Send SMS</TabsTrigger> */}
              <TabsTrigger value="donations">Donations</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="plant">Plant</TabsTrigger>
            </TabsList>

            {/* Projects Tab */}
            <TabsContent value="projects" className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">Project Management</h2>
                  <p className="text-muted-foreground">
                    Track and manage relief projects
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {projects.map((project) => (
                  <Card key={project.id}>
                    <CardContent className="pt-6">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              project.type === "water"
                                ? "bg-primary/10 text-primary"
                                : project.type === "trees"
                                ? "bg-drought-low/10 text-drought-low"
                                : "bg-drought-medium/10 text-drought-medium"
                            }`}
                          >
                            {getTypeIcon(project.type)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{project.name}</h3>
                              <Badge
                                variant={
                                  project.status === "active"
                                    ? "default"
                                    : project.status === "completed"
                                    ? "secondary"
                                    : "outline"
                                }
                              >
                                {getStatusIcon(project.status)}
                                <span className="ml-1 capitalize">
                                  {project.status}
                                </span>
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              {project.region} •{" "}
                              {project.beneficiaries.toLocaleString()}{" "}
                              beneficiaries
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:gap-8">
                          <div className="text-sm">
                            <p className="text-muted-foreground">Budget</p>
                            <p className="font-medium">
                              {project.spent} / {project.budget}
                            </p>
                          </div>
                          <div className="w-full sm:w-32">
                            <div className="flex justify-between text-xs mb-1">
                              <span>Progress</span>
                              <span>{project.progress}%</span>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  project.status === "completed"
                                    ? "bg-drought-low"
                                    : project.status === "active"
                                    ? "bg-primary"
                                    : "bg-muted-foreground"
                                }`}
                                style={{ width: `${project.progress}%` }}
                              />
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="hover:text-white"
                          >
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* SMS Tab */}
            {/* <TabsContent value="sms" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">SMS Broadcast</h2>
                <p className="text-muted-foreground">
                  Send alerts to rural communities
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Compose Message</CardTitle>
                    <CardDescription>
                      Select regions and write your message
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Target Regions</Label>
                      <div className="flex flex-wrap gap-2">
                        {regions.map((region) => (
                          <Button
                            key={region}
                            size="sm"
                            variant={
                              selectedRegions.includes(region)
                                ? "default"
                                : "outline"
                            }
                            onClick={() => toggleRegion(region)}
                          >
                            {region}
                          </Button>
                        ))}
                      </div>
                      {selectedRegions.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          {selectedRegions.length} region(s) selected • ~
                          {selectedRegions.length * 8500} recipients
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message (160 chars max)</Label>
                      <Textarea
                        id="message"
                        placeholder="Type your alert message in Somali..."
                        value={smsMessage}
                        onChange={(e) =>
                          setSmsMessage(e.target.value.slice(0, 160))
                        }
                        rows={4}
                      />
                      <p className="text-xs text-muted-foreground text-right">
                        {smsMessage.length}/160 characters
                      </p>
                    </div>

                    <Button
                      className="w-full"
                      disabled={!smsMessage || selectedRegions.length === 0}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send SMS
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Recent Broadcasts</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      {
                        date: "Dec 8",
                        regions: ["Togdheer", "Sanaag"],
                        message: "⚠️ DIGNIINTA: Biyo kaydi...",
                        recipients: 18500,
                      },
                      {
                        date: "Dec 5",
                        regions: ["Awdal"],
                        message: "💧 Berkadka cusub waa...",
                        recipients: 8200,
                      },
                      {
                        date: "Dec 1",
                        regions: ["All"],
                        message: "📢 Barnaamijka gargaarka...",
                        recipients: 52000,
                      },
                    ].map((broadcast, i) => (
                      <div key={i} className="p-3 bg-muted rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">
                            {broadcast.date}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {broadcast.recipients.toLocaleString()} sent
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {broadcast.message}
                        </p>
                        <div className="flex gap-1 mt-2">
                          {broadcast.regions.map((r) => (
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
            </TabsContent> */}

            {/* Donations Tab */}
            <TabsContent value="donations" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Donation Tracking</h2>
                <p className="text-muted-foreground">
                  Monitor incoming donations
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Monthly Donations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={donationData}>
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
                            "Amount",
                          ]}
                        />
                        <Bar
                          dataKey="amount"
                          fill="var(--color-primary)"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Donation Sources</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={donationSources}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          dataKey="value"
                          label={({ name, percent }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                          }
                          labelLine={false}
                        >
                          {donationSources.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value) => [
                            `$${value.toLocaleString()}`,
                            "Amount",
                          ]}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-wrap justify-center gap-4 mt-4">
                      {donationSources.map((source) => (
                        <div
                          key={source.name}
                          className="flex items-center gap-2 text-sm"
                        >
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: source.color }}
                          />
                          <span>{source.name}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Donations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 font-medium">Date</th>
                          <th className="text-left py-3 font-medium">Donor</th>
                          <th className="text-left py-3 font-medium">Type</th>
                          <th className="text-right py-3 font-medium">
                            Amount
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {
                            date: "Dec 9",
                            donor: "Anonymous",
                            type: "Money",
                            amount: "$500",
                          },
                          {
                            date: "Dec 8",
                            donor: "Dahabshiil Corp",
                            type: "Money",
                            amount: "$5,000",
                          },
                          {
                            date: "Dec 7",
                            donor: "Water Aid Intl",
                            type: "Equipment",
                            amount: "10 pumps",
                          },
                          {
                            date: "Dec 6",
                            donor: "Community Fund",
                            type: "Money",
                            amount: "$1,250",
                          },
                          {
                            date: "Dec 5",
                            donor: "Local Business",
                            type: "Water",
                            amount: "5,000L",
                          },
                        ].map((d, i) => (
                          <tr key={i} className="border-b border-border">
                            <td className="py-3 text-muted-foreground">
                              {d.date}
                            </td>
                            <td className="py-3">{d.donor}</td>
                            <td className="py-3">
                              <Badge variant="secondary">{d.type}</Badge>
                            </td>
                            <td className="py-3 text-right font-medium">
                              {d.amount}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reports Tab */}
            <TabsContent value="reports" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Government Reports</h2>
                <p className="text-muted-foreground">
                  Generate and submit reports
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    title: "Monthly Activity Report",
                    period: "December 2024",
                    status: "draft",
                  },
                  {
                    title: "Q4 Financial Summary",
                    period: "Oct-Dec 2024",
                    status: "submitted",
                  },
                  {
                    title: "Project Impact Assessment",
                    period: "2024",
                    status: "approved",
                  },
                ].map((report, i) => (
                  <Card key={i}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <FileText className="w-5 h-5 text-primary" />
                        </div>
                        <Badge
                          variant={
                            report.status === "approved"
                              ? "default"
                              : report.status === "submitted"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {report.status}
                        </Badge>
                      </div>
                      <h3 className="font-semibold">{report.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {report.period}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full mt-4 bg-transparent"
                      >
                        {report.status === "draft" ? "Edit" : "View"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Generate New Report</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Report Type</Label>
                      <select className="w-full h-10 px-3 rounded-md border border-input bg-background">
                        <option>Monthly Activity</option>
                        <option>Financial Summary</option>
                        <option>Project Impact</option>
                        <option>Emergency Response</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label>Period</Label>
                      <Input type="month" defaultValue="2024-12" />
                    </div>
                  </div>
                  <Button>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
            {/* Plants tab */}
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
