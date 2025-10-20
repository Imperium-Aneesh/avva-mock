import React, { useMemo, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Mic,
  Square,
  Sun,
  Moon,
  Activity,
  Bell,
  AlertTriangle,
  Clock3,
  Stethoscope,
  Pill,
  UserRound,
  ClipboardList,
  ArrowUpRight,
  Mail
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";

// ----------------------
// Mock Data
// ----------------------
const residents = [
  {
    id: "garcia",
    name: "Maria Garcia",
    room: "AL-214",
    photo: "MG",
    flags: [
      { label: "Meal partial x2", type: "warn" },
      { label: "PT this AM", type: "info" }
    ],
    brief:
      "Partial lunch and dinner yesterday; anxious mid‑afternoon, calmed after walk. Next med due 9:00 PM.",
    meds: [
      { name: "Calcium 600 mg", time: "9:00 PM", status: "Due tonight" },
      { name: "Sertraline 50 mg", time: "8:00 AM", status: "Given" }
    ],
    notes: [
      {
        ts: "Today 2:40 PM",
        text: "More anxious than usual after PT. Walked 10 minutes outside; calmer after."
      },
      { ts: "Yesterday 6:30 PM", text: "Ate 50% of dinner. Encouraged fluids." }
    ]
  },
  {
    id: "lee",
    name: "Jin Lee",
    room: "MC-105",
    photo: "JL",
    flags: [{ label: "↑ toileting vs baseline", type: "warn" }],
    brief:
      "Night restlessness noted; toileting frequency above baseline; encourage fluids and monitor.",
    meds: [
      { name: "Tamsulosin 0.4 mg", time: "9:00 PM", status: "Due tonight" },
      { name: "Vitamin D 1000 IU", time: "8:00 AM", status: "Given" }
    ],
    notes: [
      { ts: "Today 5:10 AM", text: "Up to restroom 3x between 1–5 AM." },
      { ts: "Yesterday 1:20 PM", text: "Took short nap; appetite fair." }
    ]
  },
  {
    id: "smith",
    name: "Robert Smith",
    room: "AL-118",
    photo: "RS",
    flags: [
      { label: "Fall 2d ago", type: "alert" },
      { label: "Family visit 5 PM", type: "info" }
    ],
    brief: "Minor fall two days ago, no injury. Family visiting today at 5 PM.",
    meds: [
      { name: "Lisinopril 10 mg", time: "8:00 AM", status: "Given" },
      { name: "Acetaminophen 325 mg", time: "PRN", status: "N/A" }
    ],
    notes: [
      { ts: "Today 11:05 AM", text: "Ambulated w/ cane 100 ft, steady." },
      { ts: "2 days ago 8:15 PM", text: "Minor fall, no injury; monitored." }
    ]
  }
];

// ----------------------
// UI Helpers
// ----------------------
function FlagBadge({ label, type }: { label: string; type: "info" | "warn" | "alert" }) {
  const variants: Record<string, string> = {
    alert: "bg-destructive/10 text-destructive border-destructive/30",
    warn: "bg-amber-500/10 text-amber-700 border-amber-400/30",
    info: "bg-primary/5 text-primary border-primary/20"
  };
  return (
    <span className={`inline-flex items-center border ${variants[type]} rounded-full px-2 py-0.5 text-xs`}>{label}</span>
  );
}

// Generic modal
function useModal() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState<React.ReactNode>(null);
  const show = (t: string, b: React.ReactNode) => {
    setTitle(t); setBody(b); setOpen(true);
  };
  const modal = (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="rounded-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="sr-only">Details</DialogDescription>
        </DialogHeader>
        <div className="mt-2 text-sm space-y-2">{body}</div>
        <DialogFooter>
          <Button className="rounded-xl" variant="default" onClick={() => setOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
  return { show, modal } as const;
}

// ----------------------
// Caregiver App (with recording animation + active buttons)
// ----------------------
function ResidentCard({ r, onOpen }: { r: any; onOpen: (mode: "brief"|"meds"|"notes", r: any) => void }) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-all rounded-2xl">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9 text-sm"><AvatarFallback>{r.photo}</AvatarFallback></Avatar>
            <div>
              <CardTitle className="text-base">{r.name}</CardTitle>
              <CardDescription className="text-xs">Room {r.room}</CardDescription>
            </div>
          </div>
          <Button variant="ghost" size="icon" aria-label="Open profile" onClick={() => onOpen("brief", r)}>
            <ArrowUpRight className="h-4 w-4"/>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-2">
        <div className="flex flex-wrap gap-1">
          {r.flags.map((f: any, i: number) => (
            <FlagBadge key={i} label={f.label} type={f.type} />
          ))}
        </div>
        <p className="text-sm text-muted-foreground leading-5">{r.brief}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          <Button variant="outline" size="sm" className="rounded-xl" onClick={() => onOpen("brief", r)}>
            <ClipboardList className="h-4 w-4 mr-1"/> Brief
          </Button>
          <Button variant="outline" size="sm" className="rounded-xl" onClick={() => onOpen("meds", r)}>
            <Pill className="h-4 w-4 mr-1"/> Meds
          </Button>
          <Button variant="outline" size="sm" className="rounded-xl" onClick={() => onOpen("notes", r)}>
            <Stethoscope className="h-4 w-4 mr-1"/> Notes
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function CaregiverAppMock() {
  const [recording, setRecording] = useState(false);
  const { show, modal } = useModal();

  const onOpen = (mode: "brief"|"meds"|"notes", r: any) => {
    if (mode === "brief") {
      show(`${r.name} — Brief`, <p>{r.brief}</p>);
    } else if (mode === "meds") {
      show(`${r.name} — Medications`, (
        <ul className="list-disc pl-5 space-y-1">
          {r.meds.map((m: any, i: number) => <li key={i}><span className="font-medium">{m.name}</span> — {m.time} · {m.status}</li>)}
        </ul>
      ));
    } else {
      show(`${r.name} — Notes`, (
        <ul className="list-disc pl-5 space-y-1">
          {r.notes.map((n: any, i: number) => <li key={i}><span className="text-muted-foreground">{n.ts}:</span> {n.text}</li>)}
        </ul>
      ));
    }
  };

  return (
    <div className="mx-auto max-w-md p-4">
      {modal}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <UserRound className="h-5 w-5"/>
          <div>
            <div className="text-sm font-medium">Good evening, Alex</div>
            <div className="text-xs text-muted-foreground">Shift: 3:00–11:00 PM · Unit AL‑2</div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Sun className="h-4 w-4"/>
          <Switch aria-label="Dark mode"/>
          <Moon className="h-4 w-4"/>
        </div>
      </div>

      <Card className="rounded-2xl border-dashed">
        <CardContent className="pt-6">
          <div className="text-sm text-muted-foreground mb-2">Ask Avva</div>
          <div className="flex gap-2">
            <Input placeholder="Ask: What changed since my last shift?" className="rounded-xl"/>
            <Button className="rounded-xl" variant="default" onClick={() => show("30‑second Brief", <p>Two notable items for Maria Garcia… plus priority list for first‑hour rounding.</p>)}>
              30s Brief
            </Button>
          </div>

          {/* Mic button with recording animation */}
          <div className="flex items-center justify-center mt-6">
            <div className="relative">
              {recording && (
                <span className="absolute inset-0 -m-3 rounded-full border-2 border-primary/40 animate-ping pointer-events-none"/>
              )}
              <Button
                size="lg"
                className={`rounded-full h-16 w-16 transition-all ${recording ? "bg-red-600" : ""}`}
                aria-label={recording ? "Stop" : "Hold to speak"}
                onClick={() => setRecording((v) => !v)}
              >
                {recording ? <Square className="h-6 w-6"/> : <Mic className="h-6 w-6"/>}
              </Button>
            </div>
          </div>

          <div className="mt-4 p-3 rounded-xl bg-muted/50 text-sm leading-6">
            <span className="font-medium">Avva:</span> Two notable items for Maria Garcia: partial lunch and dinner yesterday; anxious mid‑afternoon and calmed after a walk. Next med due at 9:00 PM. Would you like a 30‑second evening brief?
          </div>
        </CardContent>
      </Card>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm font-medium">Resident Watchlist</div>
        <Button variant="ghost" size="sm" onClick={() => show("Alerts", <p>No new critical alerts.</p>)}><Bell className="h-4 w-4 mr-1"/> Alerts</Button>
      </div>

      <div className="mt-2 grid gap-3">
        {residents.map((r) => <ResidentCard key={r.id} r={r} onOpen={onOpen}/>)}
      </div>

      <div className="mt-4 text-xs text-muted-foreground flex items-center gap-2">
        <Activity className="h-3.5 w-3.5"/> Since‑last‑shift computed from ADLs, incidents, notes, and meds.
      </div>
    </div>
  );
}

// ----------------------
// Manager Dashboard (watchlist buttons active, nicer layout, replaced panel)
// ----------------------
function DashboardMock() {
  const { show, modal } = useModal();
  const onOpen = (mode: "brief"|"meds"|"notes", r: any) => {
    if (mode === "brief") {
      show(`${r.name} — Brief`, <p>{r.brief}</p>);
    } else if (mode === "meds") {
      show(`${r.name} — Medications`, (
        <ul className="list-disc pl-5 space-y-1">
          {r.meds.map((m: any, i: number) => <li key={i}><span className="font-medium">{m.name}</span> — {m.time} · {m.status}</li>)}
        </ul>
      ));
    } else {
      show(`${r.name} — Notes`, (
        <ul className="list-disc pl-5 space-y-1">
          {r.notes.map((n: any, i: number) => <li key={i}><span className="text-muted-foreground">{n.ts}:</span> {n.text}</li>)}
        </ul>
      ));
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {modal}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">Avva Manager Dashboard</h2>
          <p className="text-sm text-muted-foreground">Unit AL‑2 · Today</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-xl" onClick={() => alert("PDF exported")}>Export Huddle PDF</Button>
          <Button className="rounded-xl" onClick={() => show("Team Notified", <p>Notifications sent to on‑shift staff.</p>)}><Bell className="h-4 w-4 mr-1"/> Notify Team</Button>
        </div>
      </div>

      <div className="grid gap-4">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">Watchlist</CardTitle>
            <CardDescription>Prioritize first‑hour rounding</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-3">
            {residents.map((r) => (
              <Card key={r.id} className="rounded-2xl">
                <CardContent className="pt-4 space-y-2">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8 text-xs"><AvatarFallback>{r.photo}</AvatarFallback></Avatar>
                    <div>
                      <div className="text-sm font-medium">{r.name}</div>
                      <div className="text-xs text-muted-foreground">{r.room}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {r.flags.map((f:any, i:number) => <FlagBadge key={i} label={f.label} type={f.type}/>) }
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Button size="sm" variant="outline" className="rounded-xl" onClick={() => onOpen("brief", r)}><ClipboardList className="h-4 w-4 mr-1"/> Brief</Button>
                    <Button size="sm" variant="outline" className="rounded-xl" onClick={() => onOpen("meds", r)}><Pill className="h-4 w-4 mr-1"/> Meds</Button>
                    <Button size="sm" variant="outline" className="rounded-xl" onClick={() => onOpen("notes", r)}><Stethoscope className="h-4 w-4 mr-1"/> Notes</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Replaced panel: Follow‑ups */}
      <div className="mt-4">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2"><Mail className="h-4 w-4"/> Huddle Agenda</CardTitle>
            <CardDescription>Auto‑generated for medtechs/managers</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal pl-4 text-sm space-y-2">
              <li>Maria Garcia — partial meals x2; evening nudge; next med 9 PM</li>
              <li>Jin Lee — ↑ toileting; encourage fluids; check for UTI symptoms</li>
              <li>Robert Smith — fall two days ago; family visiting 5 PM</li>
            </ol>
          </CardContent>
          <CardFooter className="justify-end">
            <Button variant="outline" className="rounded-xl" onClick={() => alert("PDF exported")}>Export PDF</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

// ----------------------
// Email Newsletter (Highlights removed)
// ----------------------
function EmailNewsletterMock() {
  return (
    <div className="mx-auto max-w-2xl p-6 bg-background">
      <Card className="rounded-2xl overflow-hidden border shadow-sm">
        <CardHeader className="bg-muted/50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Avva Shift Digest — AL‑2</CardTitle>
              <CardDescription>Prepared for evening shift · 6:30 PM</CardDescription>
            </div>
            <Badge>Today</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Highlights section removed as requested */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Resident Updates</h4>
            {residents.map((r) => (
              <div key={r.id} className="mb-3">
                <div className="flex items-center gap-2">
                  <Avatar className="h-7 w-7 text-xs"><AvatarFallback>{r.photo}</AvatarFallback></Avatar>
                  <div className="text-sm font-medium">{r.name} <span className="text-muted-foreground font-normal">· {r.room}</span></div>
                </div>
                <div className="mt-1 flex flex-wrap gap-1">{r.flags.map((f:any, i:number) => (<FlagBadge key={i} label={f.label} type={f.type}/>))}</div>
                <p className="text-sm text-muted-foreground mt-1">{r.brief}</p>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <div className="text-xs text-muted-foreground">Generated by Avva · Since‑last‑shift insights</div>
          <Button size="sm" className="rounded-xl" variant="outline" onClick={() => alert("Opening Dashboard…")}>Open Dashboard</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default function AvvaMockups() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Avva Mockups</h1>
          <p className="text-sm text-muted-foreground">Caregiver app, manager dashboard, and email newsletter preview</p>
        </div>
        <Tabs defaultValue="app" className="w-full">
          <TabsList className="rounded-2xl flex flex-wrap gap-2">
            <TabsTrigger value="app">Caregiver App</TabsTrigger>
            <TabsTrigger value="dashboard">Manager Dashboard</TabsTrigger>
            <TabsTrigger value="email">Email Newsletter</TabsTrigger>
          </TabsList>
          <div className="mt-4"/>
          <TabsContent value="app"><CaregiverAppMock/></TabsContent>
          <TabsContent value="dashboard"><DashboardMock/></TabsContent>
          <TabsContent value="email"><EmailNewsletterMock/></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
