"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, AlertTriangle, Droplets, MapPin, ArrowRight, RotateCcw } from "lucide-react"

type USSDScreen = "main" | "alerts" | "water" | "report" | "language" | "confirm"

interface USSDState {
  screen: USSDScreen
  language: "somali" | "english"
  selectedOption?: string
}

export default function RuralDashboard() {
  const [ussdState, setUssdState] = useState<USSDState>({
    screen: "main",
    language: "somali",
  })

  const screens: Record<USSDScreen, { title: string; options: { key: string; label: string; next?: USSDScreen }[] }> = {
    main: {
      title: ussdState.language === "somali" ? "Biyo - Maamulka Abaaraha" : "Biyo - Drought Management",
      options: [
        { key: "1", label: ussdState.language === "somali" ? "Digniinaha" : "Alerts", next: "alerts" },
        { key: "2", label: ussdState.language === "somali" ? "Biyaha" : "Water Points", next: "water" },
        { key: "3", label: ussdState.language === "somali" ? "War Soo Dir" : "Report Issue", next: "report" },
        { key: "0", label: ussdState.language === "somali" ? "Luqadda" : "Language", next: "language" },
      ],
    },
    alerts: {
      title: ussdState.language === "somali" ? "⚠️ DIGNIINAHA" : "⚠️ CURRENT ALERTS",
      options: [
        {
          key: "!",
          label: ussdState.language === "somali" ? "TOGDHEER: Abaar dhexdhexaad ah" : "TOGDHEER: Medium drought risk",
        },
        { key: "!", label: ussdState.language === "somali" ? "SANAAG: Abaar sare" : "SANAAG: High drought risk" },
        { key: "#", label: ussdState.language === "somali" ? "Dib u laabo" : "Back", next: "main" },
      ],
    },
    water: {
      title: ussdState.language === "somali" ? "💧 BIYAHA KUGU DHOW" : "💧 NEAREST WATER",
      options: [
        { key: "1", label: ussdState.language === "somali" ? "Berkad Burco - 2km" : "Burco Well - 2km" },
        { key: "2", label: ussdState.language === "somali" ? "Ceelka Oog - 5km" : "Oog Borehole - 5km" },
        { key: "3", label: ussdState.language === "somali" ? "Webi Shebeelle - 8km" : "Shebeelle River - 8km" },
        { key: "#", label: ussdState.language === "somali" ? "Dib u laabo" : "Back", next: "main" },
      ],
    },
    report: {
      title: ussdState.language === "somali" ? "📝 WAR SOO DIR" : "📝 REPORT ISSUE",
      options: [
        {
          key: "1",
          label: ussdState.language === "somali" ? "Biyaha waa yaryihiin" : "Water shortage",
          next: "confirm",
        },
        { key: "2", label: ussdState.language === "somali" ? "Xoolaha waa bukaan" : "Livestock sick", next: "confirm" },
        { key: "3", label: ussdState.language === "somali" ? "Cagaar ma jiro" : "No pasture", next: "confirm" },
        { key: "#", label: ussdState.language === "somali" ? "Dib u laabo" : "Back", next: "main" },
      ],
    },
    language: {
      title: "🌍 SELECT LANGUAGE",
      options: [
        { key: "1", label: "Somali", next: "main" },
        { key: "2", label: "English", next: "main" },
      ],
    },
    confirm: {
      title: ussdState.language === "somali" ? "✅ WAA LA DIRAY!" : "✅ REPORT SENT!",
      options: [
        {
          key: "",
          label:
            ussdState.language === "somali"
              ? "Waxaan helay warakaaga. Waan kuu soo waci doonaa 24 saac gudahood."
              : "We received your report. We will contact you within 24 hours.",
        },
        { key: "#", label: ussdState.language === "somali" ? "Dib u laabo" : "Back to menu", next: "main" },
      ],
    },
  }

  const handleSelect = (next?: USSDScreen, key?: string) => {
    if (ussdState.screen === "language" && key) {
      setUssdState({
        screen: next || "main",
        language: key === "1" ? "somali" : "english",
      })
    } else if (next) {
      setUssdState((prev) => ({ ...prev, screen: next, selectedOption: key }))
    }
  }

  const smsExamples = [
    {
      type: "incoming",
      from: "Biyo Alert",
      message:
        ussdState.language === "somali"
          ? "⚠️ DIGNIINTA ABAARAHA: Togdheer waxaa laga filayaa inay roob yar da'do toddobaadkan. Biyo kaydi."
          : "⚠️ DROUGHT ALERT: Togdheer expected to receive minimal rainfall this week. Store water.",
    },
    {
      type: "incoming",
      from: "Biyo Water",
      message:
        ussdState.language === "somali"
          ? "💧 BIYO: Berkadka Burco waa shaqeynaya. Saacadaha: 6am-6pm. Xadka: 20L qof kasta."
          : "💧 WATER: Burco well is operational. Hours: 6am-6pm. Limit: 20L per person.",
    },
    {
      type: "outgoing",
      to: "252-XXX-XXXX",
      message: "BIYO REPORT BIYA-YARI BURCO",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader title="Rural Community Interface" />

      <main className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">USSD & SMS Interface</h2>
            <p className="text-muted-foreground">Simple menu-based system for button phones. Dial *123# to access.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* USSD Simulator */}
            <Card className="overflow-hidden">
              <CardHeader className="bg-sidebar text-sidebar-foreground">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Phone className="w-5 h-5" />
                  USSD Menu Simulator
                </CardTitle>
                <CardDescription className="text-sidebar-foreground/70">*123# Interactive Demo</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="bg-sidebar min-h-[400px] p-4 flex flex-col">
                  <div className="bg-black/30 rounded-lg p-4 flex-1 font-mono text-sm text-green-400">
                    <div className="mb-4 text-center border-b border-green-400/30 pb-2">
                      {screens[ussdState.screen].title}
                    </div>
                    <div className="space-y-2">
                      {screens[ussdState.screen].options.map((option, i) => (
                        <div key={i} className="flex gap-2">
                          {option.key && <span className="text-yellow-400">{option.key}.</span>}
                          <span>{option.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-4">
                    {screens[ussdState.screen].options
                      .filter((o) => o.next)
                      .map((option, i) => (
                        <Button
                          key={i}
                          variant="secondary"
                          size="sm"
                          className="bg-sidebar-accent text-sidebar-accent-foreground"
                          onClick={() => handleSelect(option.next, option.key)}
                        >
                          {option.key}
                        </Button>
                      ))}
                    <Button
                      variant="outline"
                      size="sm"
                      className="col-span-3 border-sidebar-border text-sidebar-foreground bg-transparent"
                      onClick={() => setUssdState({ screen: "main", language: ussdState.language })}
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset Demo
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* SMS Examples */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertTriangle className="w-5 h-5 text-drought-medium" />
                  SMS Alert Examples
                </CardTitle>
                <CardDescription>Automated alerts sent to registered phones</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {smsExamples.map((sms, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-lg ${
                      sms.type === "incoming" ? "bg-muted ml-0 mr-8" : "bg-primary/10 ml-8 mr-0"
                    }`}
                  >
                    <div className="text-xs text-muted-foreground mb-1">
                      {sms.type === "incoming" ? `From: ${sms.from}` : `To: ${sms.to}`}
                    </div>
                    <p className="text-sm">{sms.message}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Flow Diagram */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>USSD User Flow</CardTitle>
              <CardDescription>How rural users interact with the system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
                <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
                  <Phone className="w-4 h-4" />
                  <span>Dial *123#</span>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground hidden sm:block" />
                <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
                  <span>Select Option (1-3)</span>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground hidden sm:block" />
                <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg">
                  <Droplets className="w-4 h-4 text-primary" />
                  <span>Get Info/Report</span>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground hidden sm:block" />
                <div className="flex items-center gap-2 px-4 py-2 bg-drought-low/20 rounded-lg">
                  <MapPin className="w-4 h-4 text-drought-low" />
                  <span>Take Action</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Features */}
          <div className="grid sm:grid-cols-3 gap-4 mt-8">
            <Card>
              <CardContent className="pt-6">
                <div className="w-10 h-10 rounded-lg bg-drought-high/20 flex items-center justify-center mb-3">
                  <AlertTriangle className="w-5 h-5 text-drought-high" />
                </div>
                <h3 className="font-semibold mb-1">Instant Alerts</h3>
                <p className="text-sm text-muted-foreground">Receive drought warnings in Somali via SMS</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-3">
                  <Droplets className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Find Water</h3>
                <p className="text-sm text-muted-foreground">Locate nearest working water points</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-10 h-10 rounded-lg bg-drought-medium/20 flex items-center justify-center mb-3">
                  <Phone className="w-5 h-5 text-drought-medium" />
                </div>
                <h3 className="font-semibold mb-1">Report Issues</h3>
                <p className="text-sm text-muted-foreground">Send reports via simple USSD codes</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
