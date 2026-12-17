import "dotenv/config";
import express from "express";
import type { Request, Response, NextFunction } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Please add it in Settings > Secrets."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

interface PredictionResult {
  disease: string;
  confidence: number;
  causes: string;
  symptoms: string;
  solution: string;
  prevention: string;
  note: string;
}

const predictionSchema = {
  type: "object",
  properties: {
    disease: {
      type: "string",
      description:
        "Crop and disease name (e.g. 'Tomato — Early Blight', 'Potato — Healthy', or 'Not a plant leaf' if unrelated).",
    },
    confidence: {
      type: "number",
      description: "Confidence percentage from 0 to 100.",
    },
    causes: {
      type: "string",
      description:
        "Possible biological or environmental causes (fungal, bacterial, viral, pest, nutrient deficiency, or none if healthy).",
    },
    symptoms: {
      type: "string",
      description: "Observed and common visible symptoms on the leaf.",
    },
    solution: {
      type: "string",
      description:
        "Practical integrated pest and disease management steps for the farmer.",
    },
    prevention: {
      type: "string",
      description: "Preventive practices to protect future harvests.",
    },
    note: {
      type: "string",
      description:
        "Important agricultural disclaimer reminding confirmation with a local agricultural officer before chemical treatments.",
    },
  },
  required: [
    "disease",
    "confidence",
    "causes",
    "symptoms",
    "solution",
    "prevention",
    "note",
  ],
};

const languageNameMap: Record<string, string> = {
  en: "English",
  ta: "Tamil (தமிழ்)",
  hi: "Hindi (हिन्दी)",
};

async function handlePredict(req: Request, res: Response): Promise<void> {
  try {
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: "Please upload a crop or leaf image." });
      return;
    }

    if (!file.mimetype.startsWith("image/")) {
      res.status(400).json({ error: "Please choose a valid image file." });
      return;
    }

    const rawCrop =
      typeof req.body?.crop === "string" ? req.body.crop.trim().slice(0, 60) : "";
    const rawLang =
      typeof req.body?.language === "string" ? req.body.language.trim() : "en";
    const targetLanguage = languageNameMap[rawLang] || "English";

    const ai = getGeminiClient();
    const base64Image = file.buffer.toString("base64");

    const cropContext = rawCrop
      ? `The farmer indicated the crop/plant is: ${rawCrop}.`
      : "Auto-detect the crop/plant species from the image if identifiable.";

    const prompt = [
      "You are Krushi Mithra Plant Doctor AI, an agricultural plant pathology and pest specialist.",
      cropContext,
      "Examine the uploaded image carefully.",
      "If the image clearly shows a plant leaf or crop, identify the crop and most likely disease, pest damage, nutrient deficiency, or confirm if the leaf appears healthy.",
      "If the image is not a plant or leaf, state that clearly in 'disease' with low confidence and guide the farmer to upload a clear leaf photo.",
      `Write all text fields (disease, causes, symptoms, solution, prevention, note) naturally and clearly in ${targetLanguage}.`,
    ].join(" ");

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: [
        {
          type: "image",
          mime_type: file.mimetype,
          data: base64Image,
        },
        {
          type: "text",
          text: prompt,
        },
      ],
      system_instruction:
        `You are Krushi Mithra, an agricultural plant health assistant. Always return structured JSON matching the requested schema in ${targetLanguage}. Never recommend unsafe or unverified pesticide dosages; advise consulting a local agricultural officer for confirmation.`,
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: predictionSchema,
      },
    });

    const outputText = interaction.output_text?.trim();
    if (!outputText) {
      res
        .status(502)
        .json({ error: "AI model did not return a diagnosis report." });
      return;
    }

    const parsed = JSON.parse(outputText) as Partial<PredictionResult>;
    const confidenceNum = Number(parsed.confidence);
    const result: PredictionResult = {
      disease: parsed.disease || "Unknown condition",
      confidence: Number.isFinite(confidenceNum)
        ? Math.max(0, Math.min(100, confidenceNum))
        : 0,
      causes: parsed.causes || "Not available",
      symptoms: parsed.symptoms || "Not available",
      solution: parsed.solution || "Not available",
      prevention: parsed.prevention || "Not available",
      note:
        parsed.note ||
        "AI results are suggestions, not a laboratory diagnosis. Confirm severe or uncertain cases with a local agricultural officer.",
    };

    res.json(result);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to analyse plant image.";
    const status =
      message.includes("GEMINI_API_KEY") || message.includes("API_KEY")
        ? 500
        : 502;
    res.status(status).json({ error: message });
  }
}

interface GeocodingResponse {
  results?: Array<{
    name: string;
    admin1?: string;
    country?: string;
    latitude: number;
    longitude: number;
  }>;
}

interface OpenMeteoForecastResponse {
  current?: {
    time?: string;
    temperature_2m?: number;
    relative_humidity_2m?: number;
    precipitation?: number;
    weather_code?: number;
    wind_speed_10m?: number;
  };
  hourly?: {
    time?: string[];
    precipitation_probability?: number[];
  };
}

interface NominatimReverseResponse {
  address?: {
    city?: string;
    town?: string;
    village?: string;
    county?: string;
    state?: string;
    country?: string;
  };
}

async function resolveLocationNameFromCoords(
  lat: number,
  lon: number
): Promise<string> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`;
    const resp = await fetch(url, {
      headers: { "User-Agent": "KrushiMithraApp/1.0" },
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!resp.ok) return `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
    const data = (await resp.json()) as NominatimReverseResponse;
    const addr = data.address;
    if (!addr) return `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
    const place =
      addr.city || addr.town || addr.village || addr.county || addr.state;
    if (place && addr.state && place !== addr.state) {
      return `${place}, ${addr.state}`;
    }
    return place || addr.country || `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
  } catch {
    return `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
  }
}

async function handleWeather(req: Request, res: Response): Promise<void> {
  try {
    const latParam =
      typeof req.query.lat === "string" ? Number(req.query.lat) : NaN;
    const lonParam =
      typeof req.query.lon === "string" ? Number(req.query.lon) : NaN;
    const cityParam =
      typeof req.query.city === "string" ? req.query.city.trim() : "";

    let latitude = latParam;
    let longitude = lonParam;
    let locationName = "";

    if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
      if (
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
      ) {
        res.status(400).json({ error: "Invalid coordinates provided." });
        return;
      }
      locationName = await resolveLocationNameFromCoords(latitude, longitude);
    } else {
      const searchQuery = cityParam || "Chennai";
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        searchQuery
      )}&count=1&language=en&format=json`;
      const geoResp = await fetch(geoUrl);
      if (!geoResp.ok) {
        res
          .status(502)
          .json({ error: "Unable to look up city location for weather." });
        return;
      }
      const geoData = (await geoResp.json()) as GeocodingResponse;
      const match = geoData.results?.[0];
      if (!match) {
        res.status(404).json({
          error: `Location "${searchQuery}" not found. Try another city or town.`,
        });
        return;
      }
      latitude = match.latitude;
      longitude = match.longitude;
      locationName = [match.name, match.admin1, match.country]
        .filter(Boolean)
        .slice(0, 2)
        .join(", ");
    }

    const forecastUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m` +
      `&hourly=precipitation_probability&timezone=auto&forecast_days=1`;

    const weatherResp = await fetch(forecastUrl);
    if (!weatherResp.ok) {
      res.status(502).json({ error: "Failed to fetch live weather data." });
      return;
    }

    const forecast = (await weatherResp.json()) as OpenMeteoForecastResponse;
    const current = forecast.current;
    if (!current || typeof current.temperature_2m !== "number") {
      res.status(502).json({ error: "Incomplete weather data received." });
      return;
    }

    let rainChance = 0;
    const hourlyTimes = forecast.hourly?.time || [];
    const hourlyProbs = forecast.hourly?.precipitation_probability || [];
    if (current.time && hourlyTimes.length > 0 && hourlyProbs.length > 0) {
      const currentHourPrefix = current.time.slice(0, 13);
      const idx = hourlyTimes.findIndex((t) => t.startsWith(currentHourPrefix));
      const matchedProb = idx >= 0 ? hourlyProbs[idx] : hourlyProbs[0];
      if (typeof matchedProb === "number") {
        rainChance = matchedProb;
      }
    }

    res.json({
      location: locationName,
      latitude,
      longitude,
      temperature: Math.round(current.temperature_2m),
      humidity: Math.round(current.relative_humidity_2m ?? 0),
      rainChance: Math.round(rainChance),
      windSpeed: Math.round(current.wind_speed_10m ?? 0),
      weatherCode: current.weather_code ?? 0,
      updatedAt: current.time || new Date().toISOString(),
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch live weather.";
    res.status(502).json({ error: message });
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json());

  const runUpload = (req: Request, res: Response, next: NextFunction) => {
    upload.single("image")(req, res, (err: unknown) => {
      if (err) {
        const message =
          err instanceof Error ? err.message : "File upload error.";
        res.status(400).json({ error: message });
        return;
      }
      next();
    });
  };

  app.post("/api/predict", runUpload, handlePredict);
  app.post("/predict", runUpload, handlePredict);
  app.get("/api/weather", handleWeather);

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.use((_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Krushi Mithra server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
