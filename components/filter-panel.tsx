"use client"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, Sparkles, Flame, Maximize2, Globe } from "lucide-react"
import type { FilterType } from "@/lib/celestial-data"

interface FilterPanelProps {
  activeFilter: FilterType
  onFilterChange: (filter: FilterType) => void
}

export function FilterPanel({ activeFilter, onFilterChange }: FilterPanelProps) {
  const filters = [
    {
      id: "closest" as FilterType,
      title: "Étoiles les plus proches",
      description: "Top 50 étoiles visibles à l'œil nu",
      icon: Star,
      color: "text-chart-1",
    },
    {
      id: "brightest" as FilterType,
      title: "Étoiles les plus brillantes",
      description: "Top 50 par magnitude apparente",
      icon: Sparkles,
      color: "text-chart-2",
    },
    {
      id: "hottest" as FilterType,
      title: "Étoiles les plus chaudes",
      description: "Top 50 par température",
      icon: Flame,
      color: "text-chart-5",
    },
    {
      id: "largest" as FilterType,
      title: "Étoiles les plus grosses",
      description: "Top 50 par taille",
      icon: Maximize2,
      color: "text-chart-3",
    },
    {
      id: "planets" as FilterType,
      title: "Planètes du système solaire",
      description: "Visualiser les planètes",
      icon: Globe,
      color: "text-chart-4",
    },
  ]

  return (
    <div className="p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold mb-2">Filtres de visualisation</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Sélectionnez un filtre pour afficher les objets célestes
        </p>
      </div>

      <div className="space-y-3">
        {filters.map((filter) => {
          const Icon = filter.icon
          const isActive = activeFilter === filter.id

          return (
            <Card
              key={filter.id}
              className={`cursor-pointer transition-all hover:border-primary/50 ${
                isActive ? "border-primary bg-primary/5" : ""
              }`}
              onClick={() => onFilterChange(filter.id)}
            >
              <CardHeader className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`flex-shrink-0 ${filter.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-sm font-medium mb-1 leading-relaxed">{filter.title}</CardTitle>
                    <CardDescription className="text-xs leading-relaxed">{filter.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          )
        })}
      </div>

      <div className="pt-4 border-t border-border">
        <Button
          variant="outline"
          className="w-full bg-transparent"
          onClick={() => onFilterChange("all")}
          disabled={activeFilter === "all"}
        >
          Réinitialiser les filtres
        </Button>
      </div>

      {activeFilter !== "all" && (
        <Card className="bg-primary/5 border-primary/30">
          <CardHeader className="p-4">
            <CardDescription className="text-xs leading-relaxed">
              <strong className="text-primary">Filtre actif:</strong>{" "}
              {filters.find((f) => f.id === activeFilter)?.title || "Aucun"}
            </CardDescription>
          </CardHeader>
        </Card>
      )}
    </div>
  )
}
