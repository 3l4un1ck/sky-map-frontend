"use client"

import { useState } from "react"
import { SkyMapHeader } from "@/components/sky-map-header"
import { SkyMapCanvas } from "@/components/sky-map-canvas"
import { FilterPanel } from "@/components/filter-panel"
import { ObservationControls } from "@/components/observation-controls"
import type { FilterType } from "@/lib/celestial-data"

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [observationParams, setObservationParams] = useState({
    location: { lat: 48.8566, lon: 2.3522, name: "Paris, France" },
    date: new Date().toISOString().split("T")[0],
    time: new Date().toTimeString().split(" ")[0].substring(0, 5),
  })

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <SkyMapHeader />

      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar - Filters */}
        <aside className="w-80 border-r border-border bg-card overflow-y-auto">
          <FilterPanel activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        </aside>

        {/* Main content - Sky map */}
        <main className="flex-1 flex flex-col relative">
          <SkyMapCanvas filter={activeFilter} observationParams={observationParams} />
        </main>

        {/* Right sidebar - Observation parameters */}
        <aside className="w-80 border-l border-border bg-card overflow-y-auto">
          <ObservationControls params={observationParams} onParamsChange={setObservationParams} />
        </aside>
      </div>
    </div>
  )
}
