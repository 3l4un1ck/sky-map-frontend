"use client"

import type React from "react"

import { useRef, useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { filterCelestialObjects, getConstellationStars } from "@/lib/celestial-data"
import type { CelestialObject, FilterType } from "@/lib/celestial-data"

interface SkyMapCanvasProps {
  filter: FilterType
  observationParams: {
    location: { lat: number; lon: number; name: string }
    date: string
    time: string
  }
}

export function SkyMapCanvas({ filter }: SkyMapCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [hoveredObject, setHoveredObject] = useState<CelestialObject | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [celestialObjects, setCelestialObjects] = useState<CelestialObject[]>([])
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [constellationStars, setConstellationStars] = useState<CelestialObject[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const updateSize = () => {
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight
      canvas.width = width
      canvas.height = height
      setDimensions({ width, height })
    }

    updateSize()
    window.addEventListener("resize", updateSize)
    return () => window.removeEventListener("resize", updateSize)
  }, [])

  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return

    const filtered = filterCelestialObjects(filter, 50)
    const positioned = filtered.map((obj) => ({
      ...obj,
      x: obj.x * dimensions.width,
      y: obj.y * dimensions.height,
    }))
    setCelestialObjects(positioned)
  }, [filter, dimensions])

  useEffect(() => {
    if (hoveredObject?.constellation) {
      const stars = getConstellationStars(hoveredObject.constellation)
      const positioned = stars.map((obj) => ({
        ...obj,
        x: obj.x * dimensions.width,
        y: obj.y * dimensions.height,
      }))
      setConstellationStars(positioned)
    } else {
      setConstellationStars([])
    }
  }, [hoveredObject, dimensions])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
    gradient.addColorStop(0, "rgb(15, 15, 30)")
    gradient.addColorStop(1, "rgb(8, 8, 20)")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.save()
    for (let i = 0; i < 300; i++) {
      const x = Math.random() * canvas.width
      const y = Math.random() * canvas.height
      const size = Math.random() * 1.2
      const opacity = Math.random() * 0.6 + 0.2

      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`
      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()

    if (constellationStars.length > 1) {
      ctx.save()
      ctx.strokeStyle = "rgba(100, 180, 255, 0.4)"
      ctx.lineWidth = 2
      ctx.setLineDash([5, 5])

      for (let i = 0; i < constellationStars.length - 1; i++) {
        ctx.beginPath()
        ctx.moveTo(constellationStars[i].x, constellationStars[i].y)
        ctx.lineTo(constellationStars[i + 1].x, constellationStars[i + 1].y)
        ctx.stroke()
      }

      constellationStars.forEach((star) => {
        ctx.fillStyle = "rgba(100, 180, 255, 0.3)"
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size * 7, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.restore()
    }

    celestialObjects.forEach((obj) => {
      const isHovered = hoveredObject?.id === obj.id

      let coreColor = "#FFFFFF"
      let glowColor = "200, 220, 255"

      if (obj.type === "planet") {
        coreColor = "#FFB864"
        glowColor = "255, 180, 100"
      } else if (obj.temperature) {
        if (obj.temperature > 10000) {
          coreColor = "#AACCFF" // Blue-white (hot)
          glowColor = "170, 204, 255"
        } else if (obj.temperature > 7000) {
          coreColor = "#FFFFFF" // White
          glowColor = "255, 255, 255"
        } else if (obj.temperature > 5000) {
          coreColor = "#FFFFAA" // Yellow-white
          glowColor = "255, 255, 200"
        } else {
          coreColor = "#FFCCAA" // Orange-red (cool)
          glowColor = "255, 200, 170"
        }
      }

      const gradient = ctx.createRadialGradient(obj.x, obj.y, 0, obj.x, obj.y, obj.size * 5)
      gradient.addColorStop(0, `rgba(${glowColor}, ${obj.brightness})`)
      gradient.addColorStop(0.3, `rgba(${glowColor}, ${obj.brightness * 0.5})`)
      gradient.addColorStop(0.6, `rgba(${glowColor}, ${obj.brightness * 0.2})`)
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)")

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(obj.x, obj.y, obj.size * (isHovered ? 6 : 5), 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = coreColor
      ctx.beginPath()
      ctx.arc(obj.x, obj.y, obj.size * (isHovered ? 1.8 : 1.2), 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = "rgba(255, 255, 255, 0.9)"
      ctx.beginPath()
      ctx.arc(obj.x, obj.y, obj.size * (isHovered ? 0.8 : 0.5), 0, Math.PI * 2)
      ctx.fill()
    })
  }, [hoveredObject, celestialObjects, constellationStars, dimensions])

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setMousePos({ x: e.clientX, y: e.clientY })

    const hovered = celestialObjects.find((obj) => {
      const distance = Math.sqrt((obj.x - x) ** 2 + (obj.y - y) ** 2)
      return distance < obj.size * 4
    })

    setHoveredObject(hovered || null)
  }

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-crosshair"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredObject(null)}
      />

      {hoveredObject && (
        <Card
          className="absolute pointer-events-none z-50 shadow-xl border-primary/30"
          style={{
            left: `${mousePos.x + 15}px`,
            top: `${mousePos.y + 15}px`,
          }}
        >
          <CardContent className="p-3 min-w-48">
            <div className="space-y-1.5">
              <p className="font-semibold text-base text-foreground">{hoveredObject.name}</p>
              {hoveredObject.constellation && (
                <p className="text-xs text-muted-foreground">
                  <span className="text-primary">★</span> {hoveredObject.constellation}
                </p>
              )}
              <div className="pt-1 space-y-0.5 text-xs">
                <p className="text-muted-foreground capitalize">
                  <strong className="text-foreground">Type:</strong>{" "}
                  {hoveredObject.type === "planet" ? "Planète" : "Étoile"}
                </p>
                {hoveredObject.distance && (
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Distance:</strong>{" "}
                    {hoveredObject.distance < 1
                      ? `${(hoveredObject.distance * 63241).toFixed(2)} UA`
                      : `${hoveredObject.distance} a.l.`}
                  </p>
                )}
                {hoveredObject.temperature && (
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Température:</strong> {hoveredObject.temperature}K
                  </p>
                )}
                {hoveredObject.magnitude !== undefined && (
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Magnitude:</strong> {hoveredObject.magnitude.toFixed(2)}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end gap-4">
        <Card className="bg-card/90 backdrop-blur-sm border-border/50">
          <CardContent className="p-3">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                <strong className="text-foreground">Mode:</strong> {filter === "all" ? "Vue d'ensemble" : "Filtré"}
              </p>
              <p className="text-xs text-muted-foreground">
                <strong className="text-foreground">Objets visibles:</strong> {celestialObjects.length}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/90 backdrop-blur-sm border-border/50">
          <CardContent className="p-3">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                <strong className="text-accent">★</strong> <strong className="text-foreground">Légende:</strong>
              </p>
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                  <span className="text-muted-foreground">Chaude</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                  <span className="text-muted-foreground">Moyenne</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                  <span className="text-muted-foreground">Froide</span>
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
