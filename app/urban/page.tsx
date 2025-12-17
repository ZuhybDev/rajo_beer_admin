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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CloudRain,
  Droplets,
  ThermometerSun,
  Wind,
  MapPin,
  Heart,
  DollarSign,
  Package,
  Lightbulb,
  AlertTriangle,
  TrendingDown,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const weatherData = [
  { day: "Mon", temp: 32, humidity: 25 },
  { day: "Tue", temp: 34, humidity: 22 },
  { day: "Wed", temp: 35, humidity: 20 },
  { day: "Thu", temp: 33, humidity: 28 },
  { day: "Fri", temp: 31, humidity: 35 },
  { day: "Sat", temp: 30, humidity: 40 },
  { day: "Sun", temp: 29, humidity: 45 },
];

const rainfallData = [
  { month: "Jan", actual: 5, average: 12 },
  { month: "Feb", actual: 8, average: 15 },
  { month: "Mar", actual: 20, average: 35 },
  { month: "Apr", actual: 45, average: 65 },
  { month: "May", actual: 30, average: 40 },
  { month: "Jun", actual: 2, average: 5 },
];

const waterTips = [
  {
    icon: Droplets,
    title: "Store rainwater",
    description:
      "Use clean containers to collect and store rainwater during the brief rains",
  },
  {
    icon: TrendingDown,
    title: "Reduce usage",
    description: "Take shorter showers and turn off taps when not in use",
  },
  {
    icon: Package,
    title: "Fix leaks",
    description:
      "Repair any leaking pipes or taps immediately to prevent water waste",
  },
  {
    icon: Lightbulb,
    title: "Reuse water",
    description: "Use greywater from washing for watering plants",
  },
];

const donations = [
  { type: "money", amount: "$12,450", donors: 234, icon: DollarSign },
  { type: "water", amount: "15,000L", donors: 45, icon: Droplets },
  { type: "equipment", amount: "23 items", donors: 12, icon: Package },
];

export default function UrbanDashboard() {
  const [donationAmount, setDonationAmount] = useState("");
  const [donationType, setDonationType] = useState<
    "money" | "water" | "equipment"
  >("money");

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader title="Urban Resident Dashboard" />

      <main className="container mx-auto px-4 py-6">
        <Tabs defaultValue="weather" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="donate">Donate</TabsTrigger>
            <TabsTrigger value="weather">Weather</TabsTrigger>

            <TabsTrigger value="tips">Tips</TabsTrigger>
          </TabsList>
          {/* Weather Tab */}
          <TabsContent value="weather" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">
                  Weather & Drought Forecast
                </h2>
                <p className="text-muted-foreground">
                  Somaliland regional predictions
                </p>
              </div>
              <DroughtLegend />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Temperature"
                value="34°C"
                subtitle="Feels like 38°C"
                icon={ThermometerSun}
                variant="high"
              />
              <StatCard
                title="Humidity"
                value="22%"
                subtitle="Very dry"
                icon={Wind}
                variant="high"
              />
              <StatCard
                title="Rainfall"
                value="2mm"
                subtitle="This month"
                icon={CloudRain}
                trend={{ value: -65, label: "vs avg" }}
                variant="high"
              />
              <StatCard
                title="Drought Risk"
                value="Medium"
                subtitle="Togdheer region"
                icon={AlertTriangle}
                variant="medium"
              />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    7-Day Temperature Forecast
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={weatherData}>
                      <defs>
                        <linearGradient
                          id="tempGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="var(--color-drought-high)"
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor="var(--color-drought-high)"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" axisLine={false} tickLine={false} />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        domain={[25, 40]}
                      />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="temp"
                        stroke="var(--color-drought-high)"
                        fill="url(#tempGradient)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Rainfall: Actual vs Average
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={rainfallData}>
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Bar
                        dataKey="average"
                        fill="var(--color-muted)"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="actual"
                        fill="var(--color-primary)"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="flex gap-4 justify-center mt-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded bg-muted" />
                      <span className="text-muted-foreground">Average</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded bg-primary" />
                      <span className="text-muted-foreground">Actual</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Water Map Tab */}
          <TabsContent value="water" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Community Water Map</h2>
              <p className="text-muted-foreground">
                Find water points near you
              </p>
            </div>

            <Card>
              <CardContent className="pt-6">
                {/* <SomalilandMap showWaterPoints={true} /> */}
                <div className="flex flex-wrap gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-drought-low" />
                    <span>Operational</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-drought-medium" />
                    <span>Maintenance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-drought-high" />
                    <span>Low Capacity</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  name: "Hargeisa Reservoir",
                  distance: "1.2 km",
                  status: "Operational",
                  hours: "24/7",
                  capacity: "85%",
                },
                {
                  name: "Burco Borehole",
                  distance: "3.5 km",
                  status: "Operational",
                  hours: "6am-8pm",
                  capacity: "62%",
                },
                {
                  name: "Berbera Desalination",
                  distance: "45 km",
                  status: "Maintenance",
                  hours: "Closed",
                  capacity: "0%",
                },
              ].map((point) => (
                <Card key={point.name}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          point.status === "Operational"
                            ? "bg-drought-low/20 text-drought-low"
                            : "bg-drought-medium/20 text-drought-medium"
                        }`}
                      >
                        {point.status}
                      </span>
                    </div>
                    <h3 className="font-semibold">{point.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {point.distance} away
                    </p>
                    <div className="mt-3 pt-3 border-t border-border flex justify-between text-xs text-muted-foreground">
                      <span>Hours: {point.hours}</span>
                      <span>Capacity: {point.capacity}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Tips Tab */}
          <TabsContent value="tips" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Water Conservation Tips</h2>
              <p className="text-muted-foreground">
                Practical advice for drought conditions
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {waterTips.map((tip, i) => (
                <Card key={i}>
                  <CardContent className="pt-6">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <tip.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-1">{tip.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {tip.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-drought-medium/10 border-drought-medium/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="w-6 h-6 text-drought-medium flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Current Advisory</h3>
                    <p className="text-sm text-muted-foreground">
                      Due to below-average rainfall, residents in Togdheer and
                      Sanaag are advised to reduce water consumption by 30% and
                      report any water source issues immediately.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Donate Tab */}
          <TabsContent value="donate" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Support Drought Relief</h2>
              <p className="text-muted-foreground">
                Donate money, water, or equipment
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {donations.map((d) => (
                <Card key={d.type}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <d.icon className="w-5 h-5 text-primary" />
                      </div>
                      <Heart className="w-4 h-4 text-drought-high" />
                    </div>
                    <p className="text-2xl font-bold">{d.amount}</p>
                    <p className="text-sm text-muted-foreground capitalize">
                      {d.type} donated
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {d.donors} donors
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Make a Donation</CardTitle>
                <CardDescription>
                  All donations go directly to drought relief efforts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    variant={donationType === "money" ? "default" : "outline"}
                    onClick={() => setDonationType("money")}
                    className="flex-col h-auto py-4"
                  >
                    <DollarSign className="w-5 h-5 mb-1" />
                    <span className="text-xs">Money</span>
                  </Button>
                  <Button
                    variant={donationType === "water" ? "default" : "outline"}
                    onClick={() => setDonationType("water")}
                    className="flex-col h-auto py-4"
                  >
                    <Droplets className="w-5 h-5 mb-1" />
                    <span className="text-xs">Water</span>
                  </Button>
                  <Button
                    variant={
                      donationType === "equipment" ? "default" : "outline"
                    }
                    onClick={() => setDonationType("equipment")}
                    className="flex-col h-auto py-4"
                  >
                    <Package className="w-5 h-5 mb-1" />
                    <span className="text-xs">Equipment</span>
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">
                    {donationType === "money"
                      ? "Amount (USD)"
                      : donationType === "water"
                      ? "Liters"
                      : "Description"}
                  </Label>
                  <Input
                    id="amount"
                    placeholder={
                      donationType === "money"
                        ? "50"
                        : donationType === "water"
                        ? "100"
                        : "Water tanks, pipes, etc."
                    }
                    value={donationAmount}
                    onChange={(e) => setDonationAmount(e.target.value)}
                  />
                </div>

                {donationType === "money" && (
                  <div className="flex gap-2">
                    {["$10", "$25", "$50", "$100"].map((amount) => (
                      <Button
                        key={amount}
                        variant="outline"
                        size="sm"
                        onClick={() => setDonationAmount(amount.slice(1))}
                      >
                        {amount}
                      </Button>
                    ))}
                  </div>
                )}

                <Button className="w-full" size="lg">
                  <Heart className="w-4 h-4 mr-2" />
                  Donate Now
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
