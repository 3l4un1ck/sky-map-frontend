import { Telescope } from "lucide-react"

export function SkyMapHeader() {
  return (
    <header className="border-b border-border bg-card px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
          <Telescope className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-semibold text-foreground">Carte du Ciel Interactive</h1>
          <p className="text-sm text-muted-foreground">Exploration des objets célestes</p>
        </div>
      </div>
    </header>
  )
}
