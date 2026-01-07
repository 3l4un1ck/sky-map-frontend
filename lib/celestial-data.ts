export interface CelestialObject {
  id: string
  name: string
  x: number
  y: number
  size: number
  brightness: number
  temperature?: number
  distance?: number
  magnitude?: number
  constellation?: string
  type: "star" | "planet"
}

export type FilterType = "closest" | "brightest" | "hottest" | "largest" | "planets" | "all"

// Sample dataset - in production this would come from a database
export const celestialDatabase: CelestialObject[] = [
  {
    id: "1",
    name: "Sirius",
    x: 0.2,
    y: 0.4,
    size: 4,
    brightness: 1.0,
    temperature: 9940,
    distance: 8.6,
    magnitude: -1.46,
    constellation: "Canis Major",
    type: "star",
  },
  {
    id: "2",
    name: "Canopus",
    x: 0.4,
    y: 0.3,
    size: 3.5,
    brightness: 0.9,
    temperature: 7350,
    distance: 310,
    magnitude: -0.74,
    constellation: "Carina",
    type: "star",
  },
  {
    id: "3",
    name: "Arcturus",
    x: 0.6,
    y: 0.5,
    size: 3.8,
    brightness: 0.85,
    temperature: 4290,
    distance: 36.7,
    magnitude: -0.05,
    constellation: "Boötes",
    type: "star",
  },
  {
    id: "4",
    name: "Véga",
    x: 0.8,
    y: 0.36,
    size: 3.2,
    brightness: 0.8,
    temperature: 9602,
    distance: 25,
    magnitude: 0.03,
    constellation: "Lyra",
    type: "star",
  },
  {
    id: "5",
    name: "Capella",
    x: 0.27,
    y: 0.7,
    size: 3.5,
    brightness: 0.75,
    temperature: 4940,
    distance: 42.9,
    magnitude: 0.08,
    constellation: "Auriga",
    type: "star",
  },
  {
    id: "6",
    name: "Rigel",
    x: 0.53,
    y: 0.8,
    size: 3.0,
    brightness: 0.7,
    temperature: 11000,
    distance: 860,
    magnitude: 0.13,
    constellation: "Orion",
    type: "star",
  },
  {
    id: "7",
    name: "Procyon",
    x: 0.73,
    y: 0.64,
    size: 2.8,
    brightness: 0.65,
    temperature: 6530,
    distance: 11.5,
    magnitude: 0.34,
    constellation: "Canis Minor",
    type: "star",
  },
  {
    id: "8",
    name: "Bételgeuse",
    x: 0.47,
    y: 0.9,
    size: 4.5,
    brightness: 0.6,
    temperature: 3500,
    distance: 548,
    magnitude: 0.5,
    constellation: "Orion",
    type: "star",
  },
  {
    id: "9",
    name: "Achernar",
    x: 0.15,
    y: 0.55,
    size: 3.3,
    brightness: 0.58,
    temperature: 15000,
    distance: 139,
    magnitude: 0.46,
    constellation: "Eridanus",
    type: "star",
  },
  {
    id: "10",
    name: "Hadar",
    x: 0.35,
    y: 0.45,
    size: 3.1,
    brightness: 0.56,
    temperature: 25000,
    distance: 390,
    magnitude: 0.61,
    constellation: "Centaurus",
    type: "star",
  },
  {
    id: "11",
    name: "Altaïr",
    x: 0.65,
    y: 0.25,
    size: 2.9,
    brightness: 0.54,
    temperature: 7550,
    distance: 16.7,
    magnitude: 0.77,
    constellation: "Aquila",
    type: "star",
  },
  {
    id: "12",
    name: "Aldébaran",
    x: 0.82,
    y: 0.68,
    size: 4.2,
    brightness: 0.52,
    temperature: 3910,
    distance: 65.3,
    magnitude: 0.85,
    constellation: "Taurus",
    type: "star",
  },
  {
    id: "13",
    name: "Spica",
    x: 0.45,
    y: 0.35,
    size: 3.0,
    brightness: 0.5,
    temperature: 22400,
    distance: 250,
    magnitude: 0.98,
    constellation: "Virgo",
    type: "star",
  },
  {
    id: "14",
    name: "Antarès",
    x: 0.58,
    y: 0.72,
    size: 4.8,
    brightness: 0.48,
    temperature: 3400,
    distance: 550,
    magnitude: 1.09,
    constellation: "Scorpius",
    type: "star",
  },
  {
    id: "15",
    name: "Pollux",
    x: 0.38,
    y: 0.22,
    size: 3.7,
    brightness: 0.46,
    temperature: 4666,
    distance: 33.8,
    magnitude: 1.14,
    constellation: "Gemini",
    type: "star",
  },
  { id: "p1", name: "Mercure", x: 0.3, y: 0.35, size: 2.5, brightness: 0.7, distance: 0.00000387, type: "planet" },
  { id: "p2", name: "Vénus", x: 0.42, y: 0.28, size: 3.0, brightness: 0.95, distance: 0.0000258, type: "planet" },
  { id: "p3", name: "Mars", x: 0.33, y: 0.56, size: 2.8, brightness: 0.8, distance: 0.000038, type: "planet" },
  { id: "p4", name: "Jupiter", x: 0.67, y: 0.44, size: 5.0, brightness: 0.95, distance: 0.0000413, type: "planet" },
  { id: "p5", name: "Saturne", x: 0.55, y: 0.6, size: 4.5, brightness: 0.85, distance: 0.000076, type: "planet" },
  { id: "p6", name: "Uranus", x: 0.72, y: 0.52, size: 3.8, brightness: 0.65, distance: 0.000152, type: "planet" },
  { id: "p7", name: "Neptune", x: 0.25, y: 0.48, size: 3.7, brightness: 0.6, distance: 0.000239, type: "planet" },
]

export function filterCelestialObjects(filter: FilterType, limit = 50): CelestialObject[] {
  let filtered = [...celestialDatabase]

  switch (filter) {
    case "closest":
      // 50 closest visible stars
      filtered = filtered
        .filter((obj) => obj.type === "star" && obj.distance && obj.distance < 100)
        .sort((a, b) => (a.distance || 0) - (b.distance || 0))
        .slice(0, limit)
      break

    case "brightest":
      // 50 brightest by magnitude (lower magnitude = brighter)
      filtered = filtered
        .filter((obj) => obj.type === "star" && obj.magnitude !== undefined)
        .sort((a, b) => (a.magnitude || 0) - (b.magnitude || 0))
        .slice(0, limit)
      break

    case "hottest":
      // 50 hottest stars
      filtered = filtered
        .filter((obj) => obj.type === "star" && obj.temperature)
        .sort((a, b) => (b.temperature || 0) - (a.temperature || 0))
        .slice(0, limit)
      break

    case "largest":
      // 50 largest stars
      filtered = filtered
        .filter((obj) => obj.type === "star")
        .sort((a, b) => b.size - a.size)
        .slice(0, limit)
      break

    case "planets":
      // Solar system planets
      filtered = filtered.filter((obj) => obj.type === "planet")
      break

    case "all":
    default:
      // All objects, limit to reasonable number
      filtered = filtered.slice(0, limit)
      break
  }

  return filtered
}

export function getConstellationStars(constellationName: string): CelestialObject[] {
  return celestialDatabase.filter((obj) => obj.constellation === constellationName && obj.type === "star")
}
