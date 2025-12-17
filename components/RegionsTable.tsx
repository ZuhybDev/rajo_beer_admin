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

const treeData = [
  {
    id: 1,
    region: "Maroodi Jeh",
    trees: 1997500,
    area: 210,
    species: "Moringa",
    year: 2024,
  },
  {
    id: 2,
    region: "Sanaag",
    trees: 5000,
    area: 320,
    species: "Acacia",
    year: 2023,
  },
  {
    id: 3,
    region: "Togdheer",
    trees: 9000,
    area: 270,
    species: "Neem",
    year: 2022,
  },
  {
    id: 4,
    region: "Awdal",
    trees: 13500,
    area: 410,
    species: "Moringa",
    year: 2024,
  },
  {
    id: 5,
    region: "Sool",
    trees: 123500,
    area: 4000,
    species: "Moringa",
    year: 2024,
  },
  {
    id: 6,
    region: "Saaxil",
    trees: 3000,
    area: 110,
    species: "Moringa",
    year: 2025,
  },
  {
    id: 7,
    region: "Salel",
    trees: 10000,
    area: 710,
    species: "Moringa",
    year: 2024,
  },
];

// Sort by trees (league order)
const rankedData = [...treeData].sort((a, b) => b.trees - a.trees);

export default function TreesPage() {
  return (
    <div className="min-h-screen bg-background px-6 py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Tree Planting Records</h2>
        <p className="text-muted-foreground">
          National overview of reforestation activities
        </p>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16 text-center">Rank</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Total Trees</TableHead>
              <TableHead>Planting Area (ha)</TableHead>
              <TableHead>Tree Species</TableHead>
              <TableHead>Year</TableHead>
              {/* <TableHead className="text-right">Actions</TableHead> */}
            </TableRow>
          </TableHeader>

          <TableBody>
            {rankedData.map((item, index) => {
              const rank = index + 1;
              const isTop = rank === 1;

              return (
                <TableRow
                  key={item.id}
                  className={isTop ? "bg-yellow-50/40" : ""}
                >
                  {/* Rank */}
                  <TableCell className="text-center font-bold">
                    {isTop ? (
                      <span className="inline-flex items-center gap-1 text-yellow-600">
                        👑 {rank}
                      </span>
                    ) : (
                      rank
                    )}
                  </TableCell>

                  <TableCell className="font-medium">{item.region}</TableCell>

                  <TableCell>{item.trees.toLocaleString()}</TableCell>

                  <TableCell>{item.area}</TableCell>

                  <TableCell>
                    <Badge variant={isTop ? "default" : "secondary"}>
                      {item.species}
                    </Badge>
                  </TableCell>

                  <TableCell>{item.year}</TableCell>

                  {/* <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="ghost">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-destructive border-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell> */}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
