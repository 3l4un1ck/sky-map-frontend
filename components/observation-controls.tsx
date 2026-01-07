"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Clock, Navigation } from "lucide-react"

interface ObservationParams {
  location: { lat: number; lon: number; name: string }
  date: string
  time: string
}

interface ObservationControlsProps {
  params: ObservationParams
  onParamsChange: (params: ObservationParams) => void
}

export function ObservationControls({ params, onParamsChange }: ObservationControlsProps) {
  const handleLocationChange = (field: string, value: string | number) => {
    onParamsChange({
      ...params,
      location: {
        ...params.location,
        [field]: typeof value === "string" ? value : value,
      },
    })
  }

  const handleDateChange = (date: string) => {
    onParamsChange({ ...params, date })
  }

  const handleTimeChange = (time: string) => {
    onParamsChange({ ...params, time })
  }

  const resetToNow = () => {
    onParamsChange({
      ...params,
      date: new Date().toISOString().split("T")[0],
      time: new Date().toTimeString().split(" ")[0].substring(0, 5),
    })
  }

  const useCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          onParamsChange({
            ...params,
            location: {
              lat: position.coords.latitude,
              lon: position.coords.longitude,
              name: "Position actuelle",
            },
          })
        },
        (error) => {
          console.error("Erreur de géolocalisation:", error)
        },
      )
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2">Paramètres d&apos;observation</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Configurez votre point d&apos;observation dans l&apos;espace et le temps
        </p>
      </div>

      {/* Location */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            Lieu d&apos;observation
          </CardTitle>
          <CardDescription className="text-xs leading-relaxed">Coordonnées géographiques</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label htmlFor="location-name" className="text-xs">
              Ville
            </Label>
            <Input
              id="location-name"
              value={params.location.name}
              onChange={(e) => handleLocationChange("name", e.target.value)}
              className="h-9 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor="latitude" className="text-xs">
                Latitude
              </Label>
              <Input
                id="latitude"
                type="number"
                step="0.0001"
                value={params.location.lat}
                onChange={(e) => handleLocationChange("lat", Number.parseFloat(e.target.value))}
                className="h-9 text-sm"
              />
            </div>
            <div>
              <Label htmlFor="longitude" className="text-xs">
                Longitude
              </Label>
              <Input
                id="longitude"
                type="number"
                step="0.0001"
                value={params.location.lon}
                onChange={(e) => handleLocationChange("lon", Number.parseFloat(e.target.value))}
                className="h-9 text-sm"
              />
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full text-xs bg-transparent" onClick={useCurrentLocation}>
            <Navigation className="w-3 h-3 mr-2" />
            Utiliser ma position actuelle
          </Button>
        </CardContent>
      </Card>

      {/* Date */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            Date
          </CardTitle>
          <CardDescription className="text-xs leading-relaxed">Date d&apos;observation</CardDescription>
        </CardHeader>
        <CardContent>
          <Input
            type="date"
            value={params.date}
            onChange={(e) => handleDateChange(e.target.value)}
            className="h-9 text-sm"
          />
        </CardContent>
      </Card>

      {/* Time */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            Heure
          </CardTitle>
          <CardDescription className="text-xs leading-relaxed">Heure locale d&apos;observation</CardDescription>
        </CardHeader>
        <CardContent>
          <Input
            type="time"
            value={params.time}
            onChange={(e) => handleTimeChange(e.target.value)}
            className="h-9 text-sm"
          />
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button className="flex-1" onClick={() => onParamsChange(params)}>
          Actualiser la carte
        </Button>
        <Button variant="outline" onClick={resetToNow}>
          Maintenant
        </Button>
      </div>

      <div className="pt-4 border-t border-border">
        <div className="text-xs text-muted-foreground space-y-2 leading-relaxed">
          <p>
            <strong className="text-foreground">Localisation:</strong> {params.location.name}
          </p>
          <p>
            <strong className="text-foreground">Coordonnées:</strong> {params.location.lat.toFixed(4)}°,{" "}
            {params.location.lon.toFixed(4)}°
          </p>
          <p>
            <strong className="text-foreground">Date:</strong> {new Date(params.date).toLocaleDateString("fr-FR")}
          </p>
          <p>
            <strong className="text-foreground">Heure:</strong> {params.time}
          </p>
        </div>
      </div>

      <Card className="bg-muted/30 border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-xs">Lieux prédéfinis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {[
            { name: "Paris, France", lat: 48.8566, lon: 2.3522 },
            { name: "Londres, UK", lat: 51.5074, lon: -0.1278 },
            { name: "New York, USA", lat: 40.7128, lon: -74.006 },
            { name: "Tokyo, Japon", lat: 35.6762, lon: 139.6503 },
          ].map((location) => (
            <Button
              key={location.name}
              variant="ghost"
              size="sm"
              className="w-full justify-start text-xs h-8"
              onClick={() =>
                onParamsChange({
                  ...params,
                  location,
                })
              }
            >
              {location.name}
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
