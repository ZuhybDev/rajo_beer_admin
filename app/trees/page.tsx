"use client";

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
import { Eye, Pencil, Trash2 } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard-header";
import { Sidebar } from "@/components/sidebar";
import { useRoleFromPath } from "@/lib/useRoleFromPath";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

const treeData = [
  {
    id: 1,
    region: "Sanaag",
    trees: 125000,
    area: 320,
    species: "Acacia",
    year: 2023,
  },
  {
    id: 2,
    region: "Togdheer",
    trees: 98000,
    area: 270,
    species: "Neem",
    year: 2022,
  },
  {
    id: 3,
    region: "Awdal",
    trees: 143500,
    area: 410,
    species: "Moringa",
    year: 2024,
  },
];

export default function TreesPage() {
  const router = useRouter();
    const role = useRoleFromPath()
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader  title={role === "government" ? "Government Dashboard" : "NGO Dashboard"}/>
      <div className="flex">
    {/* Sidebar */}
    <aside className="w-64 min-h-[calc(100vh-64px)] border-r bg-background">
    <Sidebar role={role} />
    </aside>
      <main className="flex-1 px-6 py-6">
        {/* Page Header */}
    
        <div className="mb-[10] flex items-center justify-between">
  <div>
    <h2 className="text-2xl font-bold">Reports</h2>
    <p className="text-muted-foreground">
    National overview of reforestation activities
    </p>
  </div>

  <Button
    onClick={() => router.push(`#`)}
    className="flex items-center gap-2"
  >
    <Plus className="w-4 h-4" />
    Add trees
  </Button>
</div>
        {/* Data Table */}
        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Region</TableHead>
                <TableHead>Total Trees</TableHead>
                <TableHead>Planting Area (ha)</TableHead>
                <TableHead>Tree Species</TableHead>
                <TableHead>Year</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {treeData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">
                    {item.region}
                  </TableCell>

                  <TableCell>
                    {item.trees.toLocaleString()}
                  </TableCell>

                  <TableCell>{item.area}</TableCell>

                  <TableCell>
                    <Badge variant="secondary">{item.species}</Badge>
                  </TableCell>

                  <TableCell>{item.year}</TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="ghost" className="hover:bg-[#2B7C3A] hover:text-[#fff]">
                        <Eye className="w-4 h-4 " />
                      </Button>

                      <Button size="sm"  variant="link" className="hover:bg-[#2B7C3A] hover:text-[#fff]">
                        <Pencil className="w-4 h-4 " />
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
