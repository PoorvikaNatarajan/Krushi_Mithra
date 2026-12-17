import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  translations,
  type AppStrings,
  type CropKey,
  type LanguageCode,
  type PageId,
} from "./translations";

interface DiagnosisResult {
  disease: string;
  confidence: number;
  causes: string;
  symptoms: string;
  solution: string;
  prevention: string;
  note: string;
}

interface ReportEntry {
  kind: "live" | "preset";
  dateKey?: "today" | "yesterday" | "earlier";
  activityKey?: "leafImageScan" | "cropHealthCheck" | "pestScouting";
  resultKey?:
    | "sampleLeafSpot"
    | "noVisibleSymptoms"
    | "fieldInspectionReminder";
  statusKey?: "review" | "healthy" | "pending";
  customDate?: string;
  customResult?: string;
  isHealthy: boolean;
}

interface WeatherData {
  location: string;
  latitude: number;
  longitude: number;
  temperature: number;
  humidity: number;
  rainChance: number;
  windSpeed: number;
  weatherCode: number;
  updatedAt: string;
}

type DetectStatus =
  | { type: "initial" }
  | { type: "invalid" }
  | { type: "ready"; fileName: string }
  | { type: "analysing" }
  | { type: "complete" }
  | { type: "error"; message: string };

const navItems: Array<{ id: PageId; icon: string }> = [
  { id: "dashboard", icon: "▦" },
  { id: "detect", icon: "⌕" },
  { id: "pests", icon: "🐛" },
  { id: "treatment", icon: "✚" },
  { id: "weather", icon: "☀" },
  { id: "reports", icon: "▤" },
  { id: "settings", icon: "⚙" },
];

const cropKeys: CropKey[] = [
  "Apple",
  "Blueberry",
  "Cherry",
  "Corn",
  "Grape",
  "Orange",
  "Peach",
  "Pepper",
  "Potato",
  "Raspberry",
  "Soybean",
  "Squash",
  "Strawberry",
  "Tomato",
];

const pestImages = [
  {
    src: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=700&q=80",
    alt: "Plant leaves",
  },
  {
    src: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=700&q=80",
    alt: "Leaf",
  },
  {
    src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=700&q=80",
    alt: "Farm crop",
  },
  {
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=700&q=80",
    alt: "Field",
  },
  {
    src: "https://images.unsplash.com/photo-1592982537447-6f2a6a0a4f0c?auto=format&fit=crop&w=700&q=80",
    alt: "Crop leaves",
  },
  {
    src: "https://images.unsplash.com/photo-1499529112087-3cb3b73c0?auto=format&fit=crop&w=700&q=80",
    alt: "Agriculture field",
  },
];

const initialReports: ReportEntry[] = [
  {
    kind: "preset",
    dateKey: "today",
    activityKey: "leafImageScan",
    resultKey: "sampleLeafSpot",
    statusKey: "review",
    isHealthy: false,
  },
  {
    kind: "preset",
    dateKey: "yesterday",
    activityKey: "cropHealthCheck",
    resultKey: "noVisibleSymptoms",
    statusKey: "healthy",
    isHealthy: true,
  },
  {
    kind: "preset",
    dateKey: "earlier",
    activityKey: "pestScouting",
    resultKey: "fieldInspectionReminder",
    statusKey: "pending",
    isHealthy: false,
  },
];

function formatTwoDigits(value: number): string {
  return String(value).padStart(2, "0");
}

function getStoredLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem("krushi_language");
    if (saved === "en" || saved === "ta" || saved === "hi") {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return "en";
}

function getWeatherMeta(
  code: number,
  t: AppStrings
): { icon: string; label: string } {
  if (code === 0) return { icon: "☀️", label: t.weather.conditions.clear };
  if (code >= 1 && code <= 3)
    return { icon: "⛅", label: t.weather.conditions.partlyCloudy };
  if (code === 45 || code === 48)
    return { icon: "🌫️", label: t.weather.conditions.fog };
  if (code >= 51 && code <= 57)
    return { icon: "🌦️", label: t.weather.conditions.drizzle };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82))
    return { icon: "🌧️", label: t.weather.conditions.rain };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return { icon: "❄️", label: t.weather.conditions.snow };
  if (code >= 95 && code <= 99)
    return { icon: "⛈️", label: t.weather.conditions.thunderstorm };
  return { icon: "🌤️", label: t.weather.conditions.partlyCloudy };
}

function getDetectStatusText(status: DetectStatus, t: AppStrings): string {
  switch (status.type) {
    case "initial":
      return t.detect.statusInitial;
    case "invalid":
      return t.detect.statusInvalidFile;
    case "ready":
      return `${status.fileName} ${t.detect.statusReadySuffix}`;
    case "analysing":
      return t.detect.statusAnalysing;
    case "complete":
      return t.detect.statusComplete;
    case "error":
      return `${t.detect.statusErrorPrefix} ${status.message}`;
  }
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [farmerName, setFarmerName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [customProfileName, setCustomProfileName] = useState<string | null>(
    null
  );

  const [activePage, setActivePage] = useState<PageId>("dashboard");
  const [language, setLanguage] = useState<LanguageCode>(getStoredLanguage);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(false);

  const [scanCount, setScanCount] = useState(8);
  const [reports, setReports] = useState<ReportEntry[]>(initialReports);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [selectedCrop, setSelectedCrop] = useState<CropKey | "">("");
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [detectStatus, setDetectStatus] = useState<DetectStatus>({
    type: "initial",
  });
  const [aiResult, setAiResult] = useState<DiagnosisResult | null>(null);

  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [cityQuery, setCityQuery] = useState("Chennai");
  const [lastWeatherMode, setLastWeatherMode] = useState<
    { type: "city"; city: string } | { type: "coords"; lat: number; lon: number }
  >({ type: "city", city: "Chennai" });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const t = translations[language];

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const fetchWeather = useCallback(
    async (
      params:
        | { type: "city"; city: string }
        | { type: "coords"; lat: number; lon: number },
      notify = false
    ) => {
      setWeatherLoading(true);
      setWeatherError(null);
      setLastWeatherMode(params);

      try {
        const query =
          params.type === "coords"
            ? `lat=${encodeURIComponent(String(params.lat))}&lon=${encodeURIComponent(
                String(params.lon)
              )}`
            : `city=${encodeURIComponent(params.city || "Chennai")}`;

        const response = await fetch(`/api/weather?${query}`);
        const payload = (await response.json()) as Partial<WeatherData> & {
          error?: string;
        };

        if (!response.ok || typeof payload.temperature !== "number") {
          throw new Error(payload.error || "Unable to fetch live weather.");
        }

        setWeatherData({
          location: payload.location || "Unknown",
          latitude: Number(payload.latitude ?? 0),
          longitude: Number(payload.longitude ?? 0),
          temperature: Number(payload.temperature),
          humidity: Number(payload.humidity ?? 0),
          rainChance: Number(payload.rainChance ?? 0),
          windSpeed: Number(payload.windSpeed ?? 0),
          weatherCode: Number(payload.weatherCode ?? 0),
          updatedAt: payload.updatedAt || "",
        });

        if (notify) {
          showToast(translations[language].toasts.weatherUpdated);
        }
      } catch (err: unknown) {
        const msg =
          err instanceof Error ? err.message : "Unable to load live weather.";
        setWeatherError(msg);
      } finally {
        setWeatherLoading(false);
      }
    },
    [language, showToast]
  );

  useEffect(() => {
    void fetchWeather({ type: "city", city: "Chennai" }, false);
  }, [fetchWeather]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function requestGeolocationWeather(notify = true) {
    if (!("geolocation" in navigator)) {
      setWeatherError(t.weather.geoUnsupported);
      showToast(t.weather.geoUnsupported);
      return;
    }

    setWeatherLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        void fetchWeather(
          { type: "coords", lat: latitude, lon: longitude },
          notify
        );
      },
      () => {
        setWeatherLoading(false);
        setWeatherError(t.weather.geoDenied);
        showToast(t.weather.geoDenied);
      },
      { timeout: 10000 }
    );
  }

  function showPage(pageId: PageId) {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleAuthSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const enteredName = isRegister ? farmerName.trim() : "";
    setCustomProfileName(enteredName || null);
    setLoggedIn(true);
    showPage("dashboard");
    showToast(isRegister ? t.toasts.accountCreated : t.toasts.welcome);
  }

  function handleLogout() {
    setLoggedIn(false);
    setFarmerName("");
    setEmail("");
    setPassword("");
    setCustomProfileName(null);
    setActivePage("dashboard");
  }

  function chooseImage(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setDetectStatus({ type: "invalid" });
      showToast(t.toasts.invalidImage);
      return;
    }
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(nextUrl);
    setAiResult(null);
    setDetectStatus({ type: "ready", fileName: file.name });
    showToast(t.toasts.imageLoaded);
  }

  function handleClearImage() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setAiResult(null);
    setDetectStatus({ type: "initial" });
  }

  async function handleAnalyseWithAI() {
    if (!selectedFile || isAnalysing) return;
    setIsAnalysing(true);
    setDetectStatus({ type: "analysing" });

    const data = new FormData();
    data.append("image", selectedFile);
    data.append("crop", selectedCrop);
    data.append("language", language);

    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        body: data,
      });
      const result = (await response.json()) as Partial<DiagnosisResult> & {
        error?: string;
      };
      if (!response.ok) {
        throw new Error(result.error || "Analysis failed");
      }

      const diagnosis: DiagnosisResult = {
        disease: result.disease || "Unknown condition",
        confidence: Number.isFinite(Number(result.confidence))
          ? Math.max(0, Math.min(100, Number(result.confidence)))
          : 0,
        causes: result.causes || "Not available",
        symptoms: result.symptoms || "Not available",
        solution: result.solution || "Not available",
        prevention: result.prevention || "Not available",
        note: result.note || t.detect.defaultNote,
      };

      setAiResult(diagnosis);
      setDetectStatus({ type: "complete" });
      setScanCount((prev) => prev + 1);
      const lowerDisease = diagnosis.disease.toLowerCase();
      const healthyCheck =
        lowerDisease.includes("healthy") ||
        lowerDisease.includes("ஆரோக்கிய") ||
        lowerDisease.includes("स्वस्थ");

      setReports((prev) => [
        {
          kind: "live",
          customDate: t.reports.today,
          customResult: diagnosis.disease,
          isHealthy: healthyCheck,
        },
        ...prev,
      ]);
      showToast(t.toasts.analysisCompleted);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Could not analyse image.";
      setDetectStatus({ type: "error", message });
      showToast(message);
    } finally {
      setIsAnalysing(false);
    }
  }

  function handleLanguageChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const nextLang = e.target.value as LanguageCode;
    setLanguage(nextLang);
    try {
      window.localStorage.setItem("krushi_language", nextLang);
    } catch {
      // Ignore storage write errors
    }
    showToast(translations[nextLang].toasts.languageUpdated);
  }

  function handleWeatherSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleaned = cityQuery.trim();
    if (!cleaned) return;
    void fetchWeather({ type: "city", city: cleaned }, true);
  }

  function handleLocationToggle(checked: boolean) {
    setLocationEnabled(checked);
    if (checked) {
      showToast(t.toasts.locationEnabled);
      requestGeolocationWeather(true);
    } else {
      showToast(t.toasts.locationDisabled);
    }
  }

  function handleNotificationsToggle(checked: boolean) {
    setNotificationsEnabled(checked);
    showToast(
      checked ? t.toasts.notificationsEnabled : t.toasts.notificationsDisabled
    );
  }

  const displayProfileName = customProfileName || t.login.defaultFarmerName;
  const avatarLetter = displayProfileName.charAt(0).toUpperCase();
  const formattedScans = formatTwoDigits(scanCount);

  const weatherMeta = weatherData
    ? getWeatherMeta(weatherData.weatherCode, t)
    : { icon: "🌤️", label: t.dashboard.loadingWeather };

  const dynamicWeatherTips: string[] = [];
  if (weatherData) {
    if (weatherData.humidity > 75) {
      dynamicWeatherTips.push(t.weather.highHumidityTip);
    }
    if (weatherData.rainChance > 50) {
      dynamicWeatherTips.push(t.weather.rainTip);
    }
    if (weatherData.temperature > 34) {
      dynamicWeatherTips.push(t.weather.highTempTip);
    }
  }
  if (dynamicWeatherTips.length === 0) {
    dynamicWeatherTips.push(t.weather.favorableTip);
  }

  function renderReportRow(entry: ReportEntry, idx: number) {
    if (entry.kind === "live") {
      return (
        <tr key={`live-${idx}`}>
          <td>{entry.customDate || t.reports.today}</td>
          <td>{t.reports.aiLeafScan}</td>
          <td>{entry.customResult}</td>
          <td>
            <span className={`tag${entry.isHealthy ? " green" : ""}`}>
              {entry.isHealthy
                ? t.reports.statusHealthy
                : t.reports.statusReview}
            </span>
          </td>
        </tr>
      );
    }

    const dateText =
      entry.dateKey === "today"
        ? t.reports.today
        : entry.dateKey === "yesterday"
          ? t.reports.yesterday
          : t.reports.earlier;

    const activityText =
      entry.activityKey === "leafImageScan"
        ? t.reports.leafImageScan
        : entry.activityKey === "cropHealthCheck"
          ? t.reports.cropHealthCheck
          : t.reports.pestScouting;

    const resultText =
      entry.resultKey === "sampleLeafSpot"
        ? t.reports.sampleLeafSpot
        : entry.resultKey === "noVisibleSymptoms"
          ? t.reports.noVisibleSymptoms
          : t.reports.fieldInspectionReminder;

    const statusText =
      entry.statusKey === "healthy"
        ? t.reports.statusHealthy
        : entry.statusKey === "review"
          ? t.reports.statusReview
          : t.reports.statusPending;

    return (
      <tr key={`preset-${idx}`}>
        <td>{dateText}</td>
        <td>{activityText}</td>
        <td>{resultText}</td>
        <td>
          <span className={`tag${entry.isHealthy ? " green" : ""}`}>
            {statusText}
          </span>
        </td>
      </tr>
    );
  }

  return (
    <>
      {!loggedIn ? (
        <section id="loginScreen" className="login-screen">
          <div className="login-visual">
            <div className="brand">
              <div className="brand-mark">✿</div> {t.brandName}
            </div>
            <div className="visual-copy">
              <div className="eyebrow">{t.login.eyebrow}</div>
              <h1>
                {t.login.heroTitleLine1}
                <br />
                {t.login.heroTitleLine2}
              </h1>
              <p>{t.login.heroSubtitle}</p>
            </div>
            <div className="visual-foot" />
          </div>
          <div className="login-panel">
            <form
              className="login-card"
              id="loginForm"
              onSubmit={handleAuthSubmit}
            >
              <div className="eyebrow eyebrow-green">
                {t.login.assistantEyebrow}
              </div>
              <h2 id="authTitle">
                {isRegister ? t.login.registerTitle : t.login.signInTitle}
              </h2>
              <p className="sub" id="authSub">
                {isRegister ? t.login.registerSub : t.login.signInSub}
              </p>

              <label className="field">
                <span>{t.settings.languageLabel}</span>
                <select value={language} onChange={handleLanguageChange}>
                  <option value="en">English</option>
                  <option value="ta">தமிழ் (Tamil)</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                </select>
              </label>

              {isRegister && (
                <div id="nameField" className="field">
                  <span>{t.login.fullNameLabel}</span>
                  <input
                    id="farmerName"
                    type="text"
                    placeholder={t.login.fullNamePlaceholder}
                    value={farmerName}
                    onChange={(e) => setFarmerName(e.target.value)}
                    required={isRegister}
                  />
                </div>
              )}
              <label className="field">
                <span>{t.login.emailLabel}</span>
                <input
                  id="email"
                  type="email"
                  placeholder={t.login.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
              <label className="field">
                <span>{t.login.passwordLabel}</span>
                <input
                  id="password"
                  type="password"
                  placeholder={t.login.passwordPlaceholder}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={4}
                />
              </label>
              <button className="primary wide" type="submit" id="authSubmit">
                {isRegister ? t.login.registerBtn : t.login.signInBtn}
              </button>
              <p className="auth-switch-copy">
                <span id="switchText">
                  {isRegister
                    ? t.login.alreadyRegisteredText
                    : t.login.newFarmerText}
                </span>{" "}
                <button
                  className="link-btn"
                  type="button"
                  id="switchAuth"
                  onClick={() => setIsRegister((prev) => !prev)}
                >
                  {isRegister
                    ? t.login.signInLink
                    : t.login.createAccountLink}
                </button>
              </p>
              <p className="login-note">{t.login.prototypeNote}</p>
            </form>
          </div>
        </section>
      ) : (
        <div id="app" className="app">
          <aside className="sidebar">
            <div className="brand">
              <div className="brand-mark">✿</div> {t.brandName}
            </div>
            <div className="nav-label">{t.sidebar.mainMenu}</div>
            <div className="nav-list">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-btn${activePage === item.id ? " active" : ""}`}
                  data-page={item.id}
                  onClick={() => showPage(item.id)}
                >
                  <span className="ico">{item.icon}</span>{" "}
                  {t.sidebar.nav[item.id]}
                </button>
              ))}
            </div>
            <div className="side-bottom">
              <b>{t.sidebar.tipTitle}</b>
              {t.sidebar.tipBody}
            </div>
          </aside>

          <main className="main">
            <header className="topbar">
              <div className="greeting">
                <small>{t.topbar.welcomeBack}</small>
                <h2 id="pageTitle">{t.topbar.pageTitles[activePage]}</h2>
              </div>
              <div className="top-actions">
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => showPage("settings")}
                  title={t.topbar.settingsTitle}
                >
                  ⚙
                </button>
                <div className="profile">
                  <div className="avatar" id="avatarLetter">
                    {avatarLetter}
                  </div>
                  <span id="profileName">{displayProfileName}</span>
                </div>
                <button
                  type="button"
                  className="secondary small-btn"
                  onClick={handleLogout}
                >
                  {t.topbar.logout}
                </button>
              </div>
            </header>

            {/* DASHBOARD */}
            <section
              id="dashboard"
              className={`page${activePage === "dashboard" ? " active" : ""}`}
            >
              <div className="hero">
                <div>
                  <div className="eyebrow">{t.dashboard.heroEyebrow}</div>
                  <h2>{t.dashboard.heroTitle}</h2>
                  <p>{t.dashboard.heroBody}</p>
                </div>
                <button
                  type="button"
                  className="primary"
                  onClick={() => showPage("detect")}
                >
                  {t.dashboard.startScanBtn}
                </button>
              </div>

              <div className="stats">
                <div className="stat">
                  <div className="stat-top">
                    <span>{t.dashboard.statScansLabel}</span>
                    <span className="stat-icon">⌕</span>
                  </div>
                  <strong id="scanCount">{formattedScans}</strong>
                  <small>{t.dashboard.statScansSub}</small>
                </div>
                <div className="stat">
                  <div className="stat-top">
                    <span>{t.dashboard.statHealthyLabel}</span>
                    <span className="stat-icon">🌿</span>
                  </div>
                  <strong>06</strong>
                  <small>{t.dashboard.statHealthySub}</small>
                </div>
                <div className="stat">
                  <div className="stat-top">
                    <span>{t.dashboard.statAlertsLabel}</span>
                    <span className="stat-icon">⚠️</span>
                  </div>
                  <strong>02</strong>
                  <small>{t.dashboard.statAlertsSub}</small>
                </div>
                <div className="stat">
                  <div className="stat-top">
                    <span>{t.dashboard.statGuidesLabel}</span>
                    <span className="stat-icon">♧</span>
                  </div>
                  <strong>04</strong>
                  <small>{t.dashboard.statGuidesSub}</small>
                </div>
              </div>

              <div className="section-head">
                <div>
                  <h3>{t.dashboard.quickActionsTitle}</h3>
                  <p>{t.dashboard.quickActionsSub}</p>
                </div>
              </div>

              <div className="content-grid">
                <div className="panel">
                  <div className="section-head mt-0">
                    <div>
                      <h3>{t.dashboard.detectProblemTitle}</h3>
                      <p>{t.dashboard.detectProblemSub}</p>
                    </div>
                  </div>
                  <div className="upload-zone">
                    <div className="upload-symbol">📷</div>
                    <h4>{t.dashboard.uploadCropTitle}</h4>
                    <p>{t.dashboard.uploadCropSub}</p>
                    <button
                      type="button"
                      className="primary"
                      onClick={() => showPage("detect")}
                    >
                      {t.dashboard.chooseImageBtn}
                    </button>
                  </div>
                </div>

                <div className="panel">
                  <h3 className="panel-title-sm">
                    {t.dashboard.farmWatchTitle}
                  </h3>
                  <div className="weather">
                    <div className="weather-head">
                      <div>
                        <small>{t.dashboard.weatherLabel}</small>
                        <p>
                          {weatherData
                            ? `${weatherData.location} · ${weatherMeta.label}`
                            : weatherLoading
                              ? t.dashboard.loadingWeather
                              : t.dashboard.weatherErrorSub}
                        </p>
                      </div>
                      <span className="weather-emoji">{weatherMeta.icon}</span>
                    </div>
                    <strong>
                      {weatherData ? `${weatherData.temperature}°C` : "--°C"}
                    </strong>
                    <p>
                      {weatherData
                        ? `${t.weather.humidityLabel}: ${weatherData.humidity}% · ${t.weather.rainChanceLabel}: ${weatherData.rainChance}%`
                        : weatherError || t.dashboard.weatherLiveSub}
                    </p>
                  </div>
                  <div className="risk-row">
                    <div className="risk-icon">🍃</div>
                    <div>
                      <b>{t.dashboard.leafSpotTitle}</b>
                      <small>{t.dashboard.leafSpotSub}</small>
                    </div>
                  </div>
                  <div className="risk-row">
                    <div className="risk-icon">🐛</div>
                    <div>
                      <b>{t.dashboard.pestReminderTitle}</b>
                      <small>{t.dashboard.pestReminderSub}</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="section-head">
                <div>
                  <h3>{t.dashboard.commonThreatsTitle}</h3>
                  <p>{t.dashboard.commonThreatsSub}</p>
                </div>
              </div>

              <div className="pest-grid">
                <article className="pest-card">
                  <img
                    src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=700&q=80"
                    alt="Green leaves"
                  />
                  <div className="pest-info">
                    <h4>{t.dashboard.threats.leafSpotTitle}</h4>
                    <p>{t.dashboard.threats.leafSpotDesc}</p>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => showPage("pests")}
                    >
                      {t.dashboard.viewGuideBtn}
                    </button>
                  </div>
                </article>
                <article className="pest-card">
                  <img
                    src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=700&q=80"
                    alt="Plant"
                  />
                  <div className="pest-info">
                    <h4>{t.dashboard.threats.aphidsTitle}</h4>
                    <p>{t.dashboard.threats.aphidsDesc}</p>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => showPage("pests")}
                    >
                      {t.dashboard.viewGuideBtn}
                    </button>
                  </div>
                </article>
                <article className="pest-card">
                  <img
                    src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=700&q=80"
                    alt="Crop"
                  />
                  <div className="pest-info">
                    <h4>{t.dashboard.threats.mildewTitle}</h4>
                    <p>{t.dashboard.threats.mildewDesc}</p>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => showPage("pests")}
                    >
                      {t.dashboard.viewGuideBtn}
                    </button>
                  </div>
                </article>
              </div>
            </section>

            {/* DISEASE DETECTION */}
            <section
              id="detect"
              className={`page${activePage === "detect" ? " active" : ""}`}
            >
              <div className="section-head">
                <div>
                  <h3>{t.detect.title}</h3>
                  <p>{t.detect.subtitle}</p>
                </div>
              </div>

              <div className="detect-grid">
                <div className="panel">
                  <h3 className="panel-title-md">{t.detect.analyseTitle}</h3>
                  <p className="sub">{t.detect.analyseSub}</p>

                  <div
                    className={`upload-zone drop${isDragging ? " drag" : ""}`}
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      chooseImage(e.dataTransfer.files[0]);
                    }}
                  >
                    {!previewUrl ? (
                      <>
                        <div className="upload-symbol">🍃</div>
                        <h4>{t.detect.dropTitle}</h4>
                        <p>{t.detect.dropSub}</p>
                      </>
                    ) : (
                      <img
                        id="preview"
                        src={previewUrl}
                        className="preview"
                        alt="Uploaded crop preview"
                      />
                    )}
                    <input
                      ref={fileInputRef}
                      id="cropImage"
                      type="file"
                      accept="image/*"
                      onChange={(e) => chooseImage(e.target.files?.[0])}
                    />
                  </div>

                  <div className="crop-field">
                    <label htmlFor="cropSelect">{t.detect.cropLabel}</label>
                    <select
                      id="cropSelect"
                      value={selectedCrop}
                      onChange={(e) =>
                        setSelectedCrop(e.target.value as CropKey | "")
                      }
                    >
                      <option value="">{t.detect.autoDetect}</option>
                      {cropKeys.map((crop) => (
                        <option key={crop} value={crop}>
                          {t.detect.crops[crop]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    className="primary wide"
                    id="analyse"
                    disabled={!selectedFile || isAnalysing}
                    onClick={handleAnalyseWithAI}
                  >
                    {isAnalysing ? (
                      <>
                        <span className="spinner" /> {t.detect.analysingBtn}
                      </>
                    ) : (
                      t.detect.analyseBtn
                    )}
                  </button>

                  <div className="upload-actions">
                    <label className="secondary" htmlFor="cropImage">
                      {t.detect.chooseImageBtn}
                    </label>
                    <button
                      type="button"
                      className="secondary"
                      onClick={handleClearImage}
                    >
                      {t.detect.clearImageBtn}
                    </button>
                  </div>

                  <div className="status-line" id="status">
                    {getDetectStatusText(detectStatus, t)}
                  </div>
                </div>

                <div className="panel">
                  <h3 className="panel-title-md">{t.detect.reportTitle}</h3>
                  <p className="sub">{t.detect.reportSub}</p>

                  {!aiResult && (
                    <div className="empty-report" id="empty">
                      <div>
                        <div className="big">🌿</div>
                        <strong>{t.detect.emptyTitle}</strong>
                        <p>{t.detect.emptySub}</p>
                      </div>
                    </div>
                  )}

                  {aiResult && (
                    <div id="aiDiagnosisResult">
                      <div className="result-head">
                        <div className="eyebrow eyebrow-green">
                          {t.detect.mostLikely}
                        </div>
                        <div className="disease" id="disease">
                          {aiResult.disease}
                        </div>
                        <div className="confidence" id="confidence">
                          {t.detect.aiConfidencePrefix}{" "}
                          {aiResult.confidence.toFixed(1)}%
                        </div>
                        <progress
                          className="meter-progress"
                          value={aiResult.confidence}
                          max={100}
                        />
                      </div>

                      <div className="info-grid">
                        <div className="info-card">
                          <h4>{t.detect.causesTitle}</h4>
                          <p id="causes">{aiResult.causes}</p>
                        </div>
                        <div className="info-card">
                          <h4>{t.detect.symptomsTitle}</h4>
                          <p id="symptoms">{aiResult.symptoms}</p>
                        </div>
                        <div className="info-card">
                          <h4>{t.detect.solutionTitle}</h4>
                          <p id="solution">{aiResult.solution}</p>
                        </div>
                        <div className="info-card">
                          <h4>{t.detect.preventionTitle}</h4>
                          <p id="prevention">{aiResult.prevention}</p>
                        </div>
                      </div>

                      <div className="advice">
                        <h4>{t.detect.noteTitle}</h4>
                        <p id="note">{aiResult.note}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="section-head">
                <div>
                  <h3>{t.detect.photoTipsTitle}</h3>
                  <p>{t.detect.photoTipsSub}</p>
                </div>
              </div>
              <div className="stats">
                {t.detect.tips.map((tip, index) => (
                  <div className="stat" key={index}>
                    <strong>{formatTwoDigits(index + 1)}</strong>
                    <small>{tip}</small>
                  </div>
                ))}
              </div>
            </section>

            {/* PEST DETECTION */}
            <section
              id="pests"
              className={`page${activePage === "pests" ? " active" : ""}`}
            >
              <div className="section-head">
                <div>
                  <h3>{t.pests.title}</h3>
                  <p>{t.pests.subtitle}</p>
                </div>
              </div>
              <div className="pest-grid">
                {t.pests.cards.map((card, index) => {
                  const img = pestImages[index] || pestImages[0];
                  return (
                    <article className="pest-card" key={card.title}>
                      <img
                        src={img.src}
                        alt={img.alt}
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=700&q=80";
                        }}
                      />
                      <div className="pest-info">
                        <h4>{card.title}</h4>
                        <p>
                          <b>{t.pests.signsLabel}</b> {card.signs}
                          <br />
                          <b>{t.pests.firstStepsLabel}</b> {card.firstSteps}
                        </p>
                        <span
                          className={`tag${card.isDisease ? "" : " green"}`}
                        >
                          {card.isDisease
                            ? t.pests.diseaseTag
                            : t.pests.pestTag}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* TREATMENT */}
            <section
              id="treatment"
              className={`page${activePage === "treatment" ? " active" : ""}`}
            >
              <div className="section-head">
                <div>
                  <h3>{t.treatment.title}</h3>
                  <p>{t.treatment.subtitle}</p>
                </div>
              </div>
              <div className="content-grid">
                <div className="panel">
                  <h3 className="panel-title-md">
                    {t.treatment.actionsTitle}
                  </h3>
                  {t.treatment.actions.map((action) => (
                    <div className="risk-row" key={action.title}>
                      <div className="risk-icon">{action.icon}</div>
                      <div>
                        <b>{action.title}</b>
                        <small>{action.detail}</small>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="panel">
                  <h3 className="panel-title-md">{t.treatment.safetyTitle}</h3>
                  <p className="safety-copy">{t.treatment.safetyBody}</p>
                  <span className="tag green">{t.treatment.safetyTag}</span>
                </div>
              </div>
            </section>

            {/* WEATHER (REAL LIVE WEATHER) */}
            <section
              id="weather"
              className={`page${activePage === "weather" ? " active" : ""}`}
            >
              <div className="section-head">
                <div>
                  <h3>{t.weather.title}</h3>
                  <p>{t.weather.subtitle}</p>
                </div>
              </div>

              <div className="weather-toolbar">
                <form
                  className="weather-search-form"
                  onSubmit={handleWeatherSearch}
                >
                  <input
                    type="text"
                    className="weather-search-input"
                    placeholder={t.weather.searchPlaceholder}
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="primary small-btn"
                    disabled={weatherLoading}
                  >
                    {t.weather.searchBtn}
                  </button>
                </form>
                <button
                  type="button"
                  className="secondary small-btn"
                  disabled={weatherLoading}
                  onClick={() => requestGeolocationWeather(true)}
                >
                  {t.weather.useLocationBtn}
                </button>
                <button
                  type="button"
                  className="secondary small-btn"
                  disabled={weatherLoading}
                  onClick={() => void fetchWeather(lastWeatherMode, true)}
                >
                  {t.weather.refreshBtn}
                </button>
              </div>

              {weatherError && (
                <div className="weather-error">{weatherError}</div>
              )}

              {weatherData && (
                <div className="weather-meta">
                  <span>
                    {t.weather.locationLabel}{" "}
                    <strong>
                      {weatherData.location} ({weatherMeta.icon}{" "}
                      {weatherMeta.label})
                    </strong>
                  </span>
                  {weatherData.updatedAt && (
                    <span>
                      {t.weather.updatedLabel}{" "}
                      <strong>
                        {weatherData.updatedAt.replace("T", " ")}
                      </strong>
                    </span>
                  )}
                </div>
              )}

              <div className="stats">
                <div className="stat">
                  <div className="stat-top">
                    {t.weather.tempLabel} <span>🌡️</span>
                  </div>
                  <strong>
                    {weatherLoading && !weatherData
                      ? "..."
                      : weatherData
                        ? `${weatherData.temperature}°C`
                        : "--"}
                  </strong>
                  <small>{t.weather.liveValueLabel}</small>
                </div>
                <div className="stat">
                  <div className="stat-top">
                    {t.weather.humidityLabel} <span>💧</span>
                  </div>
                  <strong>
                    {weatherLoading && !weatherData
                      ? "..."
                      : weatherData
                        ? `${weatherData.humidity}%`
                        : "--"}
                  </strong>
                  <small>{t.weather.liveValueLabel}</small>
                </div>
                <div className="stat">
                  <div className="stat-top">
                    {t.weather.rainChanceLabel} <span>🌧️</span>
                  </div>
                  <strong>
                    {weatherLoading && !weatherData
                      ? "..."
                      : weatherData
                        ? `${weatherData.rainChance}%`
                        : "--"}
                  </strong>
                  <small>{t.weather.liveValueLabel}</small>
                </div>
                <div className="stat">
                  <div className="stat-top">
                    {t.weather.windLabel} <span>🍃</span>
                  </div>
                  <strong>
                    {weatherLoading && !weatherData
                      ? "..."
                      : weatherData
                        ? `${weatherData.windSpeed} km/h`
                        : "--"}
                  </strong>
                  <small>{t.weather.liveValueLabel}</small>
                </div>
              </div>

              <div className="panel">
                <h3 className="panel-title-md">{t.weather.tipsTitle}</h3>
                <ul className="weather-tips-list">
                  {dynamicWeatherTips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* REPORTS */}
            <section
              id="reports"
              className={`page${activePage === "reports" ? " active" : ""}`}
            >
              <div className="section-head">
                <div>
                  <h3>{t.reports.title}</h3>
                  <p>{t.reports.subtitle}</p>
                </div>
                <button
                  type="button"
                  className="primary small-btn"
                  onClick={() => window.print()}
                >
                  {t.reports.printBtn}
                </button>
              </div>
              <div className="stats">
                <div className="stat">
                  <strong id="reportScans">{formattedScans}</strong>
                  <small>{t.reports.totalScansLabel}</small>
                </div>
                <div className="stat">
                  <strong>06</strong>
                  <small>{t.reports.healthyChecksLabel}</small>
                </div>
                <div className="stat">
                  <strong>02</strong>
                  <small>{t.reports.alertsLabel}</small>
                </div>
                <div className="stat">
                  <strong>75%</strong>
                  <small>{t.reports.healthyRatioLabel}</small>
                </div>
              </div>
              <div className="panel">
                <h3 className="panel-title-sm">
                  {t.reports.recentActivityTitle}
                </h3>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>{t.reports.colDate}</th>
                        <th>{t.reports.colActivity}</th>
                        <th>{t.reports.colResult}</th>
                        <th>{t.reports.colStatus}</th>
                      </tr>
                    </thead>
                    <tbody>{reports.map(renderReportRow)}</tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* SETTINGS (SIH PROJECT INFO REMOVED) */}
            <section
              id="settings"
              className={`page${activePage === "settings" ? " active" : ""}`}
            >
              <div className="section-head">
                <div>
                  <h3>{t.settings.title}</h3>
                  <p>{t.settings.subtitle}</p>
                </div>
              </div>
              <div className="settings-grid">
                <div className="panel">
                  <h3 className="panel-title-md">
                    {t.settings.preferencesTitle}
                  </h3>
                  <div className="setting-row">
                    <div>
                      <b>{t.settings.languageLabel}</b>
                      <small>{t.settings.languageSub}</small>
                    </div>
                    <select
                      id="languageSelect"
                      value={language}
                      onChange={handleLanguageChange}
                    >
                      <option value="en">English</option>
                      <option value="ta">தமிழ் (Tamil)</option>
                      <option value="hi">हिन्दी (Hindi)</option>
                    </select>
                  </div>
                  <div className="setting-row">
                    <div>
                      <b>{t.settings.notificationsLabel}</b>
                      <small>{t.settings.notificationsSub}</small>
                    </div>
                    <input
                      type="checkbox"
                      checked={notificationsEnabled}
                      onChange={(e) =>
                        handleNotificationsToggle(e.target.checked)
                      }
                    />
                  </div>
                  <div className="setting-row">
                    <div>
                      <b>{t.settings.locationLabel}</b>
                      <small>{t.settings.locationSub}</small>
                    </div>
                    <input
                      type="checkbox"
                      checked={locationEnabled}
                      onChange={(e) => handleLocationToggle(e.target.checked)}
                    />
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      )}

      {toastMessage && (
        <div id="toast" className="toast">
          {toastMessage}
        </div>
      )}
    </>
  );
}
