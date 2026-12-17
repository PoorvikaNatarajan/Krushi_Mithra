export type PageId =
  | "dashboard"
  | "detect"
  | "pests"
  | "treatment"
  | "weather"
  | "reports"
  | "settings";

export type LanguageCode = "en" | "ta" | "hi";

export type CropKey =
  | "Apple"
  | "Blueberry"
  | "Cherry"
  | "Corn"
  | "Grape"
  | "Orange"
  | "Peach"
  | "Pepper"
  | "Potato"
  | "Raspberry"
  | "Soybean"
  | "Squash"
  | "Strawberry"
  | "Tomato";

export interface AppStrings {
  brandName: string;
  login: {
    eyebrow: string;
    heroTitleLine1: string;
    heroTitleLine2: string;
    heroSubtitle: string;
    assistantEyebrow: string;
    signInTitle: string;
    registerTitle: string;
    signInSub: string;
    registerSub: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    signInBtn: string;
    registerBtn: string;
    newFarmerText: string;
    alreadyRegisteredText: string;
    createAccountLink: string;
    signInLink: string;
    prototypeNote: string;
    defaultFarmerName: string;
  };
  sidebar: {
    mainMenu: string;
    nav: Record<PageId, string>;
    tipTitle: string;
    tipBody: string;
  };
  topbar: {
    welcomeBack: string;
    pageTitles: Record<PageId, string>;
    settingsTitle: string;
    logout: string;
  };
  dashboard: {
    heroEyebrow: string;
    heroTitle: string;
    heroBody: string;
    startScanBtn: string;
    statScansLabel: string;
    statScansSub: string;
    statHealthyLabel: string;
    statHealthySub: string;
    statAlertsLabel: string;
    statAlertsSub: string;
    statGuidesLabel: string;
    statGuidesSub: string;
    quickActionsTitle: string;
    quickActionsSub: string;
    detectProblemTitle: string;
    detectProblemSub: string;
    uploadCropTitle: string;
    uploadCropSub: string;
    chooseImageBtn: string;
    farmWatchTitle: string;
    weatherLabel: string;
    loadingWeather: string;
    weatherLiveSub: string;
    weatherErrorSub: string;
    leafSpotTitle: string;
    leafSpotSub: string;
    pestReminderTitle: string;
    pestReminderSub: string;
    commonThreatsTitle: string;
    commonThreatsSub: string;
    viewGuideBtn: string;
    threats: {
      leafSpotTitle: string;
      leafSpotDesc: string;
      aphidsTitle: string;
      aphidsDesc: string;
      mildewTitle: string;
      mildewDesc: string;
    };
  };
  detect: {
    title: string;
    subtitle: string;
    analyseTitle: string;
    analyseSub: string;
    dropTitle: string;
    dropSub: string;
    cropLabel: string;
    autoDetect: string;
    crops: Record<CropKey, string>;
    analyseBtn: string;
    analysingBtn: string;
    chooseImageBtn: string;
    clearImageBtn: string;
    statusInitial: string;
    statusInvalidFile: string;
    statusReadySuffix: string;
    statusAnalysing: string;
    statusComplete: string;
    statusErrorPrefix: string;
    reportTitle: string;
    reportSub: string;
    emptyTitle: string;
    emptySub: string;
    mostLikely: string;
    aiConfidencePrefix: string;
    causesTitle: string;
    symptomsTitle: string;
    solutionTitle: string;
    preventionTitle: string;
    noteTitle: string;
    defaultNote: string;
    photoTipsTitle: string;
    photoTipsSub: string;
    tips: [string, string, string, string];
  };
  pests: {
    title: string;
    subtitle: string;
    signsLabel: string;
    firstStepsLabel: string;
    pestTag: string;
    diseaseTag: string;
    cards: Array<{
      title: string;
      signs: string;
      firstSteps: string;
      isDisease: boolean;
    }>;
  };
  treatment: {
    title: string;
    subtitle: string;
    actionsTitle: string;
    actions: Array<{
      icon: string;
      title: string;
      detail: string;
    }>;
    safetyTitle: string;
    safetyBody: string;
    safetyTag: string;
  };
  weather: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchBtn: string;
    useLocationBtn: string;
    refreshBtn: string;
    loadingText: string;
    tempLabel: string;
    humidityLabel: string;
    rainChanceLabel: string;
    windLabel: string;
    liveValueLabel: string;
    locationLabel: string;
    updatedLabel: string;
    tipsTitle: string;
    highHumidityTip: string;
    rainTip: string;
    highTempTip: string;
    favorableTip: string;
    geoUnsupported: string;
    geoDenied: string;
    conditions: {
      clear: string;
      partlyCloudy: string;
      fog: string;
      drizzle: string;
      rain: string;
      thunderstorm: string;
      snow: string;
    };
  };
  reports: {
    title: string;
    subtitle: string;
    printBtn: string;
    totalScansLabel: string;
    healthyChecksLabel: string;
    alertsLabel: string;
    healthyRatioLabel: string;
    recentActivityTitle: string;
    colDate: string;
    colActivity: string;
    colResult: string;
    colStatus: string;
    today: string;
    yesterday: string;
    earlier: string;
    aiLeafScan: string;
    leafImageScan: string;
    cropHealthCheck: string;
    pestScouting: string;
    sampleLeafSpot: string;
    noVisibleSymptoms: string;
    fieldInspectionReminder: string;
    statusReview: string;
    statusHealthy: string;
    statusPending: string;
  };
  settings: {
    title: string;
    subtitle: string;
    preferencesTitle: string;
    languageLabel: string;
    languageSub: string;
    notificationsLabel: string;
    notificationsSub: string;
    locationLabel: string;
    locationSub: string;
  };
  toasts: {
    accountCreated: string;
    welcome: string;
    invalidImage: string;
    imageLoaded: string;
    analysisCompleted: string;
    languageUpdated: string;
    weatherUpdated: string;
    locationEnabled: string;
    locationDisabled: string;
    notificationsEnabled: string;
    notificationsDisabled: string;
  };
}

export const translations: Record<LanguageCode, AppStrings> = {
  en: {
    brandName: "KRUSHI MITHRA",
    login: {
      eyebrow: "SMART FARMING • HEALTHIER HARVESTS",
      heroTitleLine1: "Protect your crops.",
      heroTitleLine2: "Grow your future.",
      heroSubtitle:
        "Early detection and management support for crop diseases and pest infestations.",
      assistantEyebrow: "WELCOME TO YOUR FARM ASSISTANT",
      signInTitle: "Sign in",
      registerTitle: "Create farmer account",
      signInSub: "Access your crop health dashboard and get started.",
      registerSub: "Register to explore your crop health dashboard.",
      fullNameLabel: "Full name",
      fullNamePlaceholder: "Enter your name",
      emailLabel: "Email address",
      emailPlaceholder: "farmer@example.com",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter your password",
      signInBtn: "Login to dashboard →",
      registerBtn: "Create account →",
      newFarmerText: "New farmer?",
      alreadyRegisteredText: "Already registered?",
      createAccountLink: "Create account",
      signInLink: "Sign in",
      prototypeNote: "Prototype access · Demo login, no backend authentication",
      defaultFarmerName: "Farmer",
    },
    sidebar: {
      mainMenu: "MAIN MENU",
      nav: {
        dashboard: "Dashboard",
        detect: "Disease Detection",
        pests: "Pest Detection",
        treatment: "Treatment Advice",
        weather: "Weather Monitoring",
        reports: "Reports",
        settings: "Settings",
      },
      tipTitle: "🌱 Farm care tip",
      tipBody:
        "Inspect leaves and stems regularly. Early observation can help reduce crop damage.",
    },
    topbar: {
      welcomeBack: "WELCOME BACK, FARMER",
      pageTitles: {
        dashboard: "Your farm overview",
        detect: "Disease Detection",
        pests: "Pest Detection",
        treatment: "Treatment Recommendation",
        weather: "Weather Monitoring",
        reports: "Crop Health Reports",
        settings: "Settings",
      },
      settingsTitle: "Settings",
      logout: "Logout",
    },
    dashboard: {
      heroEyebrow: "YOUR DIGITAL FARM COMPANION",
      heroTitle: "A healthier crop starts with early detection.",
      heroBody:
        "Upload a clear leaf photo, review possible symptoms and explore practical prevention guidance.",
      startScanBtn: "＋ Start crop scan",
      statScansLabel: "Scans this month",
      statScansSub: "Live & sample data",
      statHealthyLabel: "Healthy crop checks",
      statHealthySub: "Recorded checks",
      statAlertsLabel: "Active alerts",
      statAlertsSub: "Notifications",
      statGuidesLabel: "Saved guides",
      statGuidesSub: "Crop care resources",
      quickActionsTitle: "Quick actions",
      quickActionsSub: "Choose what you want to do today",
      detectProblemTitle: "Detect a crop problem",
      detectProblemSub: "Upload a leaf or plant image to begin",
      uploadCropTitle: "Upload crop image",
      uploadCropSub: "JPG or PNG · Use a clear, well-lit photo",
      chooseImageBtn: "Choose image",
      farmWatchTitle: "Farm watch",
      weatherLabel: "LIVE WEATHER",
      loadingWeather: "Loading live weather...",
      weatherLiveSub: "Live conditions",
      weatherErrorSub: "Weather unavailable",
      leafSpotTitle: "Leaf spot observation",
      leafSpotSub: "Check lower leaves for dark spots",
      pestReminderTitle: "Pest scouting reminder",
      pestReminderSub: "Inspect stems and leaf undersides",
      commonThreatsTitle: "Common crop threats",
      commonThreatsSub: "Learn symptoms and first steps",
      viewGuideBtn: "View guide →",
      threats: {
        leafSpotTitle: "Leaf spot",
        leafSpotDesc: "Brown or dark spots, sometimes with yellow edges.",
        aphidsTitle: "Aphids",
        aphidsDesc: "Small insects cluster on tender shoots.",
        mildewTitle: "Powdery mildew",
        mildewDesc: "White powder-like patches on leaves.",
      },
    },
    detect: {
      title: "🔬 Crop Disease Detection",
      subtitle:
        "Upload a clear leaf photo. Our AI model will identify a likely disease and provide treatment and prevention guidance.",
      analyseTitle: "🔍 Analyse a plant leaf",
      analyseSub:
        "Choose a clear image with one affected leaf, in good lighting.",
      dropTitle: "Drop your leaf image here",
      dropSub: "or click to browse · JPG, PNG, WEBP",
      cropLabel: "Crop / plant (optional)",
      autoDetect: "Auto detect from model",
      crops: {
        Apple: "Apple",
        Blueberry: "Blueberry",
        Cherry: "Cherry",
        Corn: "Corn",
        Grape: "Grape",
        Orange: "Orange",
        Peach: "Peach",
        Pepper: "Pepper",
        Potato: "Potato",
        Raspberry: "Raspberry",
        Soybean: "Soybean",
        Squash: "Squash",
        Strawberry: "Strawberry",
        Tomato: "Tomato",
      },
      analyseBtn: "✨ Analyse with AI",
      analysingBtn: "Analysing leaf...",
      chooseImageBtn: "📁 Choose image",
      clearImageBtn: "Clear image",
      statusInitial: "Select an image to begin.",
      statusInvalidFile: "Please choose a valid image.",
      statusReadySuffix: "selected. Ready to analyse.",
      statusAnalysing: "AI model is examining the image. Please wait.",
      statusComplete: "Analysis completed successfully.",
      statusErrorPrefix: "Could not analyse:",
      reportTitle: "🧠 AI diagnosis report",
      reportSub: "Your prediction and recommended next steps appear here.",
      emptyTitle: "Waiting for your leaf image",
      emptySub: "Your report will appear here after analysis.",
      mostLikely: "MOST LIKELY DETECTION",
      aiConfidencePrefix: "AI confidence:",
      causesTitle: "🦠 Possible causes",
      symptomsTitle: "🔎 Common symptoms",
      solutionTitle: "💊 Suggested solution",
      preventionTitle: "🛡️ Prevention",
      noteTitle: "⚠️ Important note",
      defaultNote:
        "AI results are suggestions, not a laboratory diagnosis. Confirm severe or uncertain cases with a local agricultural officer.",
      photoTipsTitle: "How to take a good photo",
      photoTipsSub: "Photo tips for accurate AI diagnosis",
      tips: [
        "Capture the affected leaf",
        "Use natural daylight",
        "Keep the camera in focus",
        "Include crop name if known",
      ],
    },
    pests: {
      title: "🐛 Pest Detection & Identification",
      subtitle: "Common pest examples, visible signs and scouting guidance",
      signsLabel: "Signs:",
      firstStepsLabel: "First steps:",
      pestTag: "Pest",
      diseaseTag: "Disease",
      cards: [
        {
          title: "Aphids",
          signs: "Tiny insects, curled leaves and sticky residue.",
          firstSteps:
            "Inspect new growth and encourage beneficial insects. Ask local experts about suitable controls.",
          isDisease: false,
        },
        {
          title: "Whiteflies",
          signs: "Small white insects fly up when leaves are disturbed.",
          firstSteps: "Check leaf undersides and monitor plants regularly.",
          isDisease: false,
        },
        {
          title: "Fall armyworm",
          signs:
            "Ragged leaf damage and feeding marks, especially in maize whorls.",
          firstSteps:
            "Scout plants and seek local extension guidance quickly.",
          isDisease: false,
        },
        {
          title: "Stem borer",
          signs: "Dead central shoots, holes or frass around stems.",
          firstSteps:
            "Check affected stems and ask an agriculture officer for crop-specific advice.",
          isDisease: false,
        },
        {
          title: "Leaf spot",
          signs: "Brown, black or tan spots on foliage.",
          firstSteps:
            "Remove affected debris where appropriate and avoid splashing water.",
          isDisease: true,
        },
        {
          title: "Powdery mildew",
          signs: "White powder-like patches on leaf surfaces.",
          firstSteps: "Improve airflow and avoid excess leaf wetness.",
          isDisease: true,
        },
      ],
    },
    treatment: {
      title: "💊 Treatment Recommendation",
      subtitle: "General integrated pest management (IPM) guidance",
      actionsTitle: "Recommended first actions",
      actions: [
        {
          icon: "🔎",
          title: "Confirm the problem",
          detail:
            "Compare symptoms and seek expert diagnosis before treatment.",
        },
        {
          icon: "✂️",
          title: "Remove affected material safely",
          detail:
            "Where appropriate, remove badly affected leaves and dispose of them responsibly.",
        },
        {
          icon: "🌿",
          title: "Improve crop conditions",
          detail: "Maintain suitable spacing, drainage and field hygiene.",
        },
        {
          icon: "👨‍🌾",
          title: "Consult an agriculture expert",
          detail:
            "Choose crop- and region-specific control methods with local guidance.",
        },
      ],
      safetyTitle: "Safety reminder",
      safetyBody:
        "Do not apply pesticides based only on an unconfirmed image result. Always follow locally approved product labels, crop-specific recommendations and protective equipment instructions.",
      safetyTag: "Farmer safety first",
    },
    weather: {
      title: "🌦️ Weather Monitoring",
      subtitle: "Live local weather data and crop health advisories",
      searchPlaceholder: "Enter city or town (e.g. Chennai, Bengaluru)",
      searchBtn: "Check weather",
      useLocationBtn: "📍 Use my location",
      refreshBtn: "↻ Refresh",
      loadingText: "Fetching live weather...",
      tempLabel: "Temperature",
      humidityLabel: "Humidity",
      rainChanceLabel: "Rain chance",
      windLabel: "Wind",
      liveValueLabel: "Live reading",
      locationLabel: "Location:",
      updatedLabel: "Updated:",
      tipsTitle: "Weather & crop health advisory",
      highHumidityTip:
        "High humidity (>75%) increases fungal leaf spot and mildew risk. Avoid late-evening overhead watering and inspect lower leaves.",
      rainTip:
        "Elevated rain chance (>50%) today. Delay foliar spraying until dry weather so treatments do not wash off.",
      highTempTip:
        "Warm temperatures (>34°C) can increase moisture stress. Irrigate early morning or late afternoon to protect root uptake.",
      favorableTip:
        "Current weather conditions are moderate for routine field scouting, pruning, and crop care.",
      geoUnsupported: "Geolocation is not supported in this browser.",
      geoDenied:
        "Location access was denied. You can search for your city above instead.",
      conditions: {
        clear: "Clear sky",
        partlyCloudy: "Partly cloudy",
        fog: "Foggy",
        drizzle: "Light drizzle",
        rain: "Rainy",
        thunderstorm: "Thunderstorm",
        snow: "Snow",
      },
    },
    reports: {
      title: "📊 Crop Health Reports",
      subtitle: "Recorded crop scans and field health activity summary",
      printBtn: "Print report",
      totalScansLabel: "Total scans",
      healthyChecksLabel: "Healthy checks",
      alertsLabel: "Alerts",
      healthyRatioLabel: "Healthy check ratio",
      recentActivityTitle: "Recent activity",
      colDate: "Date",
      colActivity: "Activity",
      colResult: "Result",
      colStatus: "Status",
      today: "Today",
      yesterday: "Yesterday",
      earlier: "Earlier",
      aiLeafScan: "AI leaf scan",
      leafImageScan: "Leaf image scan",
      cropHealthCheck: "Crop health check",
      pestScouting: "Pest scouting",
      sampleLeafSpot: "Leaf spot observation",
      noVisibleSymptoms: "No visible symptoms",
      fieldInspectionReminder: "Field inspection reminder",
      statusReview: "Review",
      statusHealthy: "Healthy",
      statusPending: "Pending",
    },
    settings: {
      title: "⚙️ Settings",
      subtitle: "Personalise your Krushi Mithra experience",
      preferencesTitle: "App preferences",
      languageLabel: "Language / மொழி / भाषा",
      languageSub: "Choose your preferred language",
      notificationsLabel: "Notifications",
      notificationsSub: "Crop reminders and risk alerts",
      locationLabel: "Location services",
      locationSub: "For local weather and regional advice",
    },
    toasts: {
      accountCreated: "Account created for this session",
      welcome: "Welcome to Krushi Mithra!",
      invalidImage: "Please select an image file",
      imageLoaded: "Image preview loaded",
      analysisCompleted: "AI analysis completed",
      languageUpdated: "Language updated across the app",
      weatherUpdated: "Live weather updated",
      locationEnabled: "Location services enabled for live weather",
      locationDisabled: "Location services disabled",
      notificationsEnabled: "Notifications enabled",
      notificationsDisabled: "Notifications disabled",
    },
  },
  ta: {
    brandName: "கிருஷி மித்ரா",
    login: {
      eyebrow: "நவீன வேளாண்மை • ஆரோக்கியமான விளைச்சல்",
      heroTitleLine1: "பயிர்களைப் பாதுகாப்போம்.",
      heroTitleLine2: "எதிர்காலத்தை வளர்ப்போம்.",
      heroSubtitle:
        "பயிர் நோய்கள் மற்றும் பூச்சித் தாக்குதல்களை ஆரம்ப நிலையிலேயே கண்டறிந்து மேலாண்மை செய்ய உதவும் தளம்.",
      assistantEyebrow: "உங்கள் வேளாண் உதவியாளருக்கு வரவேற்கிறோம்",
      signInTitle: "உள்நுழைய",
      registerTitle: "விவசாயி கணக்கை உருவாக்க",
      signInSub: "உங்கள் பயிர் ஆரோக்கியப் பலகையைப் பார்க்க உள்நுழையவும்.",
      registerSub: "உங்கள் பயிர் ஆரோக்கியப் பலகையைப் பயன்படுத்த பதிவு செய்யவும்.",
      fullNameLabel: "முழு பெயர்",
      fullNamePlaceholder: "உங்கள் பெயரை உள்ளிடவும்",
      emailLabel: "மின்னஞ்சல் முகவரி",
      emailPlaceholder: "farmer@example.com",
      passwordLabel: "கடவுச்சொல்",
      passwordPlaceholder: "உங்கள் கடவுச்சொல்லை உள்ளிடவும்",
      signInBtn: "முகப்பிற்கு உள்நுழை →",
      registerBtn: "கணக்கை உருவாக்கு →",
      newFarmerText: "புதிய விவசாயியா?",
      alreadyRegisteredText: "ஏற்கனவே பதிவு செய்துள்ளீர்களா?",
      createAccountLink: "கணக்கு உருவாக்க",
      signInLink: "உள்நுழைய",
      prototypeNote: "முன்மாதிரி அணுகல் · செயல்முறை உள்நுழைவு",
      defaultFarmerName: "விவசாயி",
    },
    sidebar: {
      mainMenu: "முதன்மை மெனு",
      nav: {
        dashboard: "முகப்பு",
        detect: "பயிர் நோய் கண்டறிதல்",
        pests: "பூச்சி கண்டறிதல்",
        treatment: "சிகிச்சை பரிந்துரை",
        weather: "வானிலை கண்காணிப்பு",
        reports: "அறிக்கைகள்",
        settings: "அமைப்புகள்",
      },
      tipTitle: "🌱 பயிர் பராமரிப்பு குறிப்பு",
      tipBody:
        "இலைகள் மற்றும் தண்டுகளைத் தொடர்ந்து பரிசோதிக்கவும். ஆரம்பக் கண்காணிப்பு பயிர் சேதத்தைக் குறைக்க உதவும்.",
    },
    topbar: {
      welcomeBack: "நல்வரவு, விவசாயி",
      pageTitles: {
        dashboard: "உங்கள் பண்ணை மேலோட்டம்",
        detect: "பயிர் நோய் கண்டறிதல்",
        pests: "பூச்சி கண்டறிதல்",
        treatment: "சிகிச்சை பரிந்துரை",
        weather: "வானிலை கண்காணிப்பு",
        reports: "பயிர் ஆரோக்கிய அறிக்கைகள்",
        settings: "அமைப்புகள்",
      },
      settingsTitle: "அமைப்புகள்",
      logout: "வெளியேறு",
    },
    dashboard: {
      heroEyebrow: "உங்கள் டிஜிட்டல் வேளாண் துணைவன்",
      heroTitle: "ஆரோக்கியமான பயிர் ஆரம்பக் கண்டறிதலில் தொடங்குகிறது.",
      heroBody:
        "தெளிவான இலைப் புகைப்படத்தைப் பதிவேற்றி, அறிகுறிகளையும் நடைமுறை தடுப்பு வழிகாட்டலையும் பெறுங்கள்.",
      startScanBtn: "＋ பயிர் பரிசோதனை தொடங்கு",
      statScansLabel: "இந்த மாதப் பரிசோதனைகள்",
      statScansSub: "நேரடி & பதிவுத் தரவு",
      statHealthyLabel: "ஆரோக்கியமான பயிர்கள்",
      statHealthySub: "பதிவான பரிசோதனைகள்",
      statAlertsLabel: "செயலில் உள்ள எச்சரிக்கைகள்",
      statAlertsSub: "அறிவிப்புகள்",
      statGuidesLabel: "சேமித்த வழிகாட்டிகள்",
      statGuidesSub: "பயிர் பராமரிப்பு வளங்கள்",
      quickActionsTitle: "விரைவுச் செயல்கள்",
      quickActionsSub: "இன்று நீங்கள் செய்ய விரும்புவதைத் தேர்ந்தெடுக்கவும்",
      detectProblemTitle: "பயிர் பிரச்சினையைக் கண்டறியவும்",
      detectProblemSub: "தொடங்க இலை அல்லது செடி படத்தைப் பதிவேற்றவும்",
      uploadCropTitle: "பயிர் படத்தைப் பதிவேற்றுக",
      uploadCropSub: "JPG அல்லது PNG · வெளிச்சமான தெளிவான படத்தைப் பயன்படுத்தவும்",
      chooseImageBtn: "படத்தைத் தேர்ந்தெடு",
      farmWatchTitle: "பண்ணைக் கண்காணிப்பு",
      weatherLabel: "நேரடி வானிலை",
      loadingWeather: "நேரடி வானிலை ஏற்றப்படுகிறது...",
      weatherLiveSub: "தற்போதைய நிலை",
      weatherErrorSub: "வானிலை கிடைக்கவில்லை",
      leafSpotTitle: "இலைப் புள்ளி கண்காணிப்பு",
      leafSpotSub: "கீழ் இலைகளில் கரும்புள்ளிகள் உள்ளதா எனப் பார்க்கவும்",
      pestReminderTitle: "பூச்சி கண்காணிப்பு நினைவூட்டல்",
      pestReminderSub: "தண்டுகள் மற்றும் இலைகளின் அடிப்பகுதியைப் பரிசோதிக்கவும்",
      commonThreatsTitle: "பொதுவான பயிர் அச்சுறுத்தல்கள்",
      commonThreatsSub: "அறிகுறிகளையும் முதல் படிகளையும் அறிந்துகொள்ளுங்கள்",
      viewGuideBtn: "வழிகாட்டியைப் பார் →",
      threats: {
        leafSpotTitle: "இலைப் புள்ளி நோய்",
        leafSpotDesc: "பழுப்பு அல்லது கருப்புப் புள்ளிகள், சில சமயம் மஞ்சள் ஓரங்களுடன்.",
        aphidsTitle: "அசுவினி (Aphids)",
        aphidsDesc: "இளம் தளிர்களில் சிறிய பூச்சிகள் கூட்டமாகத் தங்கும்.",
        mildewTitle: "சாம்பல் நோய்",
        mildewDesc: "இலைகளின் மேல் வெள்ளைப் பொடி போன்ற படலம்.",
      },
    },
    detect: {
      title: "🔬 பயிர் நோய் கண்டறிதல்",
      subtitle:
        "தெளிவான இலைப் புகைப்படத்தைப் பதிவேற்றவும். எங்கள் AI மாதிரி நோயைக் கண்டறிந்து சிகிச்சை மற்றும் தடுப்பு வழிகாட்டலை வழங்கும்.",
      analyseTitle: "🔍 செடி இலையை ஆய்வு செய்க",
      analyseSub:
        "நல்ல வெளிச்சத்தில் பாதிக்கப்பட்ட ஒரு இலையின் தெளிவான படத்தைத் தேர்ந்தெடுக்கவும்.",
      dropTitle: "இலைப் படத்தை இங்கே இழுத்து விடவும்",
      dropSub: "அல்லது தேர்ந்தெடுக்க கிளிக் செய்க · JPG, PNG, WEBP",
      cropLabel: "பயிர் / செடி (விருப்பத்திற்குரியது)",
      autoDetect: "மாதிரி தானாகக் கண்டறியும்",
      crops: {
        Apple: "ஆப்பிள்",
        Blueberry: "புளுபெர்ரி",
        Cherry: "செர்ரி",
        Corn: "மக்காச்சோளம்",
        Grape: "திராட்சை",
        Orange: "ஆரஞ்சு",
        Peach: "பீச்",
        Pepper: "மிளகாய் / குடைமிளகாய்",
        Potato: "உருளைக்கிழங்கு",
        Raspberry: "ராஸ்பெர்ரி",
        Soybean: "சோயாபீன்ஸ்",
        Squash: "பூசணி",
        Strawberry: "ஸ்ட்ராபெர்ரி",
        Tomato: "தக்காளி",
      },
      analyseBtn: "✨ AI மூலம் ஆய்வு செய்க",
      analysingBtn: "இலை ஆய்வு செய்யப்படுகிறது...",
      chooseImageBtn: "📁 படத்தைத் தேர்ந்தெடு",
      clearImageBtn: "படத்தை அழி",
      statusInitial: "தொடங்க ஒரு படத்தைத் தேர்ந்தெடுக்கவும்.",
      statusInvalidFile: "சரியான படக் கோப்பைத் தேர்ந்தெடுக்கவும்.",
      statusReadySuffix: "தேர்ந்தெடுக்கப்பட்டது. ஆய்விற்குத் தயார்.",
      statusAnalysing: "AI மாதிரி படத்தை ஆய்வு செய்கிறது. காத்திருக்கவும்.",
      statusComplete: "ஆய்வு வெற்றிகரமாக முடிந்தது.",
      statusErrorPrefix: "ஆய்வு செய்ய முடியவில்லை:",
      reportTitle: "🧠 AI நோயறிதல் அறிக்கை",
      reportSub: "உங்கள் முடிவுகளும் பரிந்துரைக்கப்பட்ட படிகளும் இங்கே தோன்றும்.",
      emptyTitle: "உங்கள் இலைப் படத்திற்காகக் காத்திருக்கிறது",
      emptySub: "ஆய்விற்குப் பிறகு அறிக்கை இங்கே தோன்றும்.",
      mostLikely: "மிக சாத்தியமான கண்டறிதல்",
      aiConfidencePrefix: "AI நம்பகத்தன்மை:",
      causesTitle: "🦠 சாத்தியமான காரணங்கள்",
      symptomsTitle: "🔎 பொதுவான அறிகுறிகள்",
      solutionTitle: "💊 பரிந்துரைக்கப்பட்ட தீர்வு",
      preventionTitle: "🛡️ தடுப்பு முறைகள்",
      noteTitle: "⚠️ முக்கியக் குறிப்பு",
      defaultNote:
        "AI முடிவுகள் வழிகாட்டுதல் மட்டுமே; ஆய்வக முடிவுகள் அல்ல. கடுமையான அல்லது சந்தேகத்திற்கிடமான நிலைகளில் உள்ளூர் வேளாண் அலுவலரை அணுகவும்.",
      photoTipsTitle: "நல்ல புகைப்படம் எடுப்பது எப்படி",
      photoTipsSub: "துல்லியமான AI நோயறிதலுக்கான குறிப்புகள்",
      tips: [
        "பாதிக்கப்பட்ட இலையைப் படம் பிடிக்கவும்",
        "இயற்கையான பகல் வெளிச்சத்தைப் பயன்படுத்தவும்",
        "கேமராவைத் தெளிவாக ஃபோகஸ் செய்யவும்",
        "தெரிந்தால் பயிர் பெயரைக் குறிப்பிடவும்",
      ],
    },
    pests: {
      title: "🐛 பூச்சி கண்டறிதல் மற்றும் அடையாளம்",
      subtitle: "பொதுவான பூச்சி வகைகள், அறிகுறிகள் மற்றும் கண்காணிப்பு வழிகாட்டல்",
      signsLabel: "அறிகுறிகள்:",
      firstStepsLabel: "முதல் படிகள்:",
      pestTag: "பூச்சி",
      diseaseTag: "நோய்",
      cards: [
        {
          title: "அசுவினி (Aphids)",
          signs: "சிறிய பூச்சிகள், சுருண்ட இலைகள் மற்றும் ஒட்டும் திரவம்.",
          firstSteps:
            "புதிய தளிர்களைப் பரிசோதித்து நன்மை செய்யும் பூச்சிகளை ஊக்குவிக்கவும். தகுந்த கட்டுப்பாட்டிற்கு வேளாண் வல்லுநர்களைக் கேட்கவும்.",
          isDisease: false,
        },
        {
          title: "வெள்ளை ஈக்கள் (Whiteflies)",
          signs: "இலைகளை அசைக்கும்போது சிறிய வெள்ளைப் பூச்சிகள் பறக்கும்.",
          firstSteps:
            "இலைகளின் அடிப்பகுதியைத் தொடர்ந்து பரிசோதிக்கவும்.",
          isDisease: false,
        },
        {
          title: "படைப்புழு (Fall armyworm)",
          signs: "குறிப்பாக மக்காச்சோளக் குருத்துகளில் கிழிந்த இலைச் சேதம்.",
          firstSteps:
            "பயிர்களைக் கண்காணித்து உடனடியாக உள்ளூர் வேளாண் ஆலோசனையைப் பெறவும்.",
          isDisease: false,
        },
        {
          title: "தண்டு துளைப்பான் (Stem borer)",
          signs: "காய்ந்த நடுக்குருத்து, தண்டுகளில் துளைகள் அல்லது எச்சம்.",
          firstSteps:
            "பாதிக்கப்பட்ட தண்டுகளைப் பரிசோதித்து வேளாண் அலுவலரின் ஆலோசனையைப் பெறவும்.",
          isDisease: false,
        },
        {
          title: "இலைப் புள்ளி நோய்",
          signs: "இலைகளில் பழுப்பு, கருப்பு அல்லது மஞ்சள் நிறப் புள்ளிகள்.",
          firstSteps:
            "பாதிக்கப்பட்ட இலைக் குப்பைகளை அகற்றி, நீர் தெறிப்பதைத் தவிர்க்கவும்.",
          isDisease: true,
        },
        {
          title: "சாம்பல் நோய்",
          signs: "இலை மேற்பரப்பில் வெள்ளைப் பொடி போன்ற படலம்.",
          firstSteps:
            "காற்றோட்டத்தை மேம்படுத்தி அதிக ஈரப்பதத்தைத் தவிர்க்கவும்.",
          isDisease: true,
        },
      ],
    },
    treatment: {
      title: "💊 சிகிச்சை பரிந்துரை",
      subtitle: "பொதுவான ஒருங்கிணைந்த பூச்சி மேலாண்மை (IPM) வழிகாட்டல்",
      actionsTitle: "பரிந்துரைக்கப்படும் முதல் நடவடிக்கைகள்",
      actions: [
        {
          icon: "🔎",
          title: "பிரச்சினையை உறுதிப்படுத்தவும்",
          detail:
            "சிகிச்சைக்கு முன் அறிகுறிகளை ஒப்பிட்டு நிபுணர் ஆலோசனை பெறவும்.",
        },
        {
          icon: "✂️",
          title: "பாதிக்கப்பட்ட பகுதிகளைப் பாதுகாப்பாக அகற்றவும்",
          detail:
            "தேவைப்படின் கடுமையாகப் பாதிக்கப்பட்ட இலைகளை அகற்றி பாதுகாப்பாக அப்புறப்படுத்தவும்.",
        },
        {
          icon: "🌿",
          title: "பயிர் வளர்ப்பு நிலையை மேம்படுத்தவும்",
          detail: "சரியான இடைவெளி, வடிகால் மற்றும் வயல் சுத்தத்தைப் பராமரிக்கவும்.",
        },
        {
          icon: "👨‍🌾",
          title: "வேளாண் நிபுணரை அணுகவும்",
          detail:
            "உங்கள் பயிருக்கும் பகுதிக்கும் ஏற்ற கட்டுப்பாட்டு முறைகளைத் தேர்ந்தெடுக்கவும்.",
        },
      ],
      safetyTitle: "பாதுகாப்பு நினைவூட்டல்",
      safetyBody:
        "உறுதி செய்யப்படாத பட முடிவுகளை மட்டும் அடிப்படையாகக் கொண்டு பூச்சிக்கொல்லிகளைப் பயன்படுத்த வேண்டாம். அங்கீகரிக்கப்பட்ட லேபிள் வழிமுறைகள் மற்றும் பாதுகாப்பு உபகரணங்களை எப்போதும் பின்பற்றவும்.",
      safetyTag: "விவசாயி பாதுகாப்பே முதன்மை",
    },
    weather: {
      title: "🌦️ வானிலை கண்காணிப்பு",
      subtitle: "உள்ளூர் நேரடி வானிலை மற்றும் பயிர் ஆரோக்கிய ஆலோசனை",
      searchPlaceholder: "நகரம் அல்லது ஊரின் பெயர் (எ.கா. சென்னை, கோயம்புத்தூர்)",
      searchBtn: "வானிலை பார்",
      useLocationBtn: "📍 என் இருப்பிடம்",
      refreshBtn: "↻ புதுப்பி",
      loadingText: "நேரடி வானிலை பெறப்படுகிறது...",
      tempLabel: "வெப்பநிலை",
      humidityLabel: "ஈரப்பதம்",
      rainChanceLabel: "மழை வாய்ப்பு",
      windLabel: "காற்றின் வேகம்",
      liveValueLabel: "நேரடி அளவீடு",
      locationLabel: "இடம்:",
      updatedLabel: "புதுப்பிக்கப்பட்டது:",
      tipsTitle: "வானிலை & பயிர் ஆரோக்கிய ஆலோசனை",
      highHumidityTip:
        "அதிக ஈரப்பதம் (>75%) பூஞ்சை இலைப் புள்ளி மற்றும் சாம்பல் நோய் அபாயத்தை அதிகரிக்கும். மாலையில் மேல்நீர் பாய்ச்சுவதைத் தவிர்த்து கீழ் இலைகளைப் பரிசோதிக்கவும்.",
      rainTip:
        "இன்று மழை வாய்ப்பு (>50%) அதிகம் உள்ளது. மருந்து தெளிப்பதை உலர் வானிலை வரும் வரை தள்ளிப் போடவும்.",
      highTempTip:
        "அதிக வெப்பநிலை (>34°C) நீரிழப்பை ஏற்படுத்தலாம். காலை அல்லது மாலையில் நீர் பாய்ச்சவும்.",
      favorableTip:
        "வழக்கமான வயல் கண்காணிப்பு மற்றும் பயிர் பராமரிப்பிற்குத் தற்போதைய வானிலை ஏற்றதாக உள்ளது.",
      geoUnsupported: "இந்த உலாவியில் இருப்பிட சேவை ஆதரிக்கப்படவில்லை.",
      geoDenied:
        "இருப்பிட அனுமதி மறுக்கப்பட்டது. மேலே உங்கள் நகரத்தைத் தேடலாம்.",
      conditions: {
        clear: "தெளிவான வானம்",
        partlyCloudy: "பகுதி மேகமூட்டம்",
        fog: "பனிமூட்டம்",
        drizzle: "லேசான தூறல்",
        rain: "மழை",
        thunderstorm: "இடியுடன் மழை",
        snow: "பனிப்பொழிவு",
      },
    },
    reports: {
      title: "📊 பயிர் ஆரோக்கிய அறிக்கைகள்",
      subtitle: "பதிவான பயிர் பரிசோதனைகள் மற்றும் செயல்பாட்டுச் சுருக்கம்",
      printBtn: "அறிக்கையை அச்சிடு",
      totalScansLabel: "மொத்த பரிசோதனைகள்",
      healthyChecksLabel: "ஆரோக்கியமான சோதனைகள்",
      alertsLabel: "எச்சரிக்கைகள்",
      healthyRatioLabel: "ஆரோக்கிய விகிதம்",
      recentActivityTitle: "சமீபத்திய செயல்பாடு",
      colDate: "தேதி",
      colActivity: "செயல்பாடு",
      colResult: "முடிவு",
      colStatus: "நிலை",
      today: "இன்று",
      yesterday: "நேற்று",
      earlier: "முன்பு",
      aiLeafScan: "AI இலைப் பரிசோதனை",
      leafImageScan: "இலைப் படப் பரிசோதனை",
      cropHealthCheck: "பயிர் ஆரோக்கிய சோதனை",
      pestScouting: "பூச்சி கண்காணிப்பு",
      sampleLeafSpot: "இலைப் புள்ளி கண்காணிப்பு",
      noVisibleSymptoms: "அறிகுறிகள் இல்லை",
      fieldInspectionReminder: "வயல் பரிசோதனை நினைவூட்டல்",
      statusReview: "மதிப்பாய்வு",
      statusHealthy: "ஆரோக்கியம்",
      statusPending: "நிலுவை",
    },
    settings: {
      title: "⚙️ அமைப்புகள்",
      subtitle: "உங்கள் கிருஷி மித்ரா அனுபவத்தைத் தனிப்பயனாக்குங்கள்",
      preferencesTitle: "செயலி விருப்பங்கள்",
      languageLabel: "Language / மொழி / भाषा",
      languageSub: "விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்",
      notificationsLabel: "அறிவிப்புகள்",
      notificationsSub: "பயிர் நினைவூட்டல்கள் மற்றும் அபாய எச்சரிக்கைகள்",
      locationLabel: "இருப்பிட சேவைகள்",
      locationSub: "உள்ளூர் வானிலை மற்றும் பகுதி ஆலோசனைக்கு",
    },
    toasts: {
      accountCreated: "இந்த அமர்வுக்கு கணக்கு உருவாக்கப்பட்டது",
      welcome: "கிருஷி மித்ராவிற்கு நல்வரவு!",
      invalidImage: "சரியான படக் கோப்பைத் தேர்ந்தெடுக்கவும்",
      imageLoaded: "பட முன்னோட்டம் ஏற்றப்பட்டது",
      analysisCompleted: "AI ஆய்வு முடிந்தது",
      languageUpdated: "செயலி முழுவதும் மொழி மாற்றப்பட்டது",
      weatherUpdated: "நேரடி வானிலை புதுப்பிக்கப்பட்டது",
      locationEnabled: "நேரடி வானிலைக்கு இருப்பிட சேவை இயக்கப்பட்டது",
      locationDisabled: "இருப்பிட சேவை நிறுத்தப்பட்டது",
      notificationsEnabled: "அறிவிப்புகள் இயக்கப்பட்டன",
      notificationsDisabled: "அறிவிப்புகள் நிறுத்தப்பட்டன",
    },
  },
  hi: {
    brandName: "कृषि मित्र",
    login: {
      eyebrow: "स्मार्ट खेती • स्वस्थ फसल",
      heroTitleLine1: "अपनी फसलों की रक्षा करें।",
      heroTitleLine2: "अपना भविष्य संवारें।",
      heroSubtitle:
        "फसल रोगों और कीट प्रकोप की प्रारंभिक पहचान और प्रबंधन सहायता।",
      assistantEyebrow: "आपके कृषि सहायक में स्वागत है",
      signInTitle: "साइन इन करें",
      registerTitle: "किसान खाता बनाएँ",
      signInSub: "अपना फसल स्वास्थ्य डैशबोर्ड देखने के लिए लॉगिन करें।",
      registerSub: "अपना फसल स्वास्थ्य डैशबोर्ड उपयोग करने के लिए पंजीकरण करें।",
      fullNameLabel: "पूरा नाम",
      fullNamePlaceholder: "अपना नाम दर्ज करें",
      emailLabel: "ईमेल पता",
      emailPlaceholder: "farmer@example.com",
      passwordLabel: "पासवर्ड",
      passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
      signInBtn: "डैशबोर्ड में लॉगिन करें →",
      registerBtn: "खाता बनाएँ →",
      newFarmerText: "नए किसान हैं?",
      alreadyRegisteredText: "पहले से पंजीकृत हैं?",
      createAccountLink: "खाता बनाएँ",
      signInLink: "साइन इन करें",
      prototypeNote: "प्रोटोटाइप एक्सेस · डेमो लॉगिन",
      defaultFarmerName: "किसान",
    },
    sidebar: {
      mainMenu: "मुख्य मेनू",
      nav: {
        dashboard: "डैशबोर्ड",
        detect: "रोग पहचान",
        pests: "कीट पहचान",
        treatment: "उपचार सुझाव",
        weather: "मौसम निगरानी",
        reports: "रिपोर्ट",
        settings: "सेटिंग्स",
      },
      tipTitle: "🌱 फसल देखभाल टिप",
      tipBody:
        "पत्तियों और तनों की नियमित जांच करें। शुरुआती पहचान से फसल नुकसान कम करने में मदद मिलती है।",
    },
    topbar: {
      welcomeBack: "वापसी पर स्वागत है, किसान",
      pageTitles: {
        dashboard: "आपके खेत का विवरण",
        detect: "रोग पहचान",
        pests: "कीट पहचान",
        treatment: "उपचार सुझाव",
        weather: "मौसम निगरानी",
        reports: "फसल स्वास्थ्य रिपोर्ट",
        settings: "सेटिंग्स",
      },
      settingsTitle: "सेटिंग्स",
      logout: "लॉगआउट",
    },
    dashboard: {
      heroEyebrow: "आपका डिजिटल कृषि साथी",
      heroTitle: "स्वस्थ फसल की शुरुआत समय पर पहचान से होती है।",
      heroBody:
        "साफ पत्ती की फोटो अपलोड करें, संभावित लक्षण देखें और व्यावहारिक रोकथाम मार्गदर्शन पाएं।",
      startScanBtn: "＋ फसल स्कैन शुरू करें",
      statScansLabel: "इस महीने के स्कैन",
      statScansSub: "लाइव और रिकॉर्ड डेटा",
      statHealthyLabel: "स्वस्थ फसल जांच",
      statHealthySub: "दर्ज की गई जांच",
      statAlertsLabel: "सक्रिय अलर्ट",
      statAlertsSub: "सूचनाएं",
      statGuidesLabel: "सहेजे गए गाइड",
      statGuidesSub: "फसल देखभाल संसाधन",
      quickActionsTitle: "त्वरित कार्य",
      quickActionsSub: "चुनें कि आज आप क्या करना चाहते हैं",
      detectProblemTitle: "फसल की समस्या पहचानें",
      detectProblemSub: "शुरू करने के लिए पत्ती या पौधे की छवि अपलोड करें",
      uploadCropTitle: "फसल छवि अपलोड करें",
      uploadCropSub: "JPG या PNG · साफ और अच्छी रोशनी वाली फोटो लें",
      chooseImageBtn: "छवि चुनें",
      farmWatchTitle: "खेत निगरानी",
      weatherLabel: "लाइव मौसम",
      loadingWeather: "लाइव मौसम लोड हो रहा है...",
      weatherLiveSub: "वर्तमान स्थिति",
      weatherErrorSub: "मौसम उपलब्ध नहीं",
      leafSpotTitle: "पत्ती धब्बा निगरानी",
      leafSpotSub: "निचली पत्तियों पर गहरे धब्बों की जांच करें",
      pestReminderTitle: "कीट जांच अनुस्मारक",
      pestReminderSub: "तनों और पत्तियों की निचली सतह की जांच करें",
      commonThreatsTitle: "सामान्य फसल खतरे",
      commonThreatsSub: "लक्षण और शुरुआती कदम जानें",
      viewGuideBtn: "गाइड देखें →",
      threats: {
        leafSpotTitle: "पत्ती धब्बा रोग",
        leafSpotDesc: "भूरे या गहरे धब्बे, कभी-कभी पीले किनारों के साथ।",
        aphidsTitle: "माहू (Aphids)",
        aphidsDesc: "नाजुक कोपलों पर छोटे कीड़े झुंड में रहते हैं।",
        mildewTitle: "चूर्णिल आसिता",
        mildewDesc: "पत्तियों पर सफेद पाउडर जैसे धब्बे।",
      },
    },
    detect: {
      title: "🔬 फसल रोग पहचान",
      subtitle:
        "साफ पत्ती की फोटो अपलोड करें। हमारा AI मॉडल संभावित रोग की पहचान कर उपचार और रोकथाम सुझाव देगा।",
      analyseTitle: "🔍 पौधे की पत्ती का विश्लेषण करें",
      analyseSub:
        "अच्छी रोशनी में प्रभावित एक पत्ती की साफ तस्वीर चुनें।",
      dropTitle: "अपनी पत्ती की छवि यहाँ छोड़ें",
      dropSub: "या चुनने के लिए क्लिक करें · JPG, PNG, WEBP",
      cropLabel: "फसल / पौधा (वैकल्पिक)",
      autoDetect: "मॉडल से स्वतः पहचानें",
      crops: {
        Apple: "सेब",
        Blueberry: "ब्लूबेरी",
        Cherry: "चेरी",
        Corn: "मक्का",
        Grape: "अंगूर",
        Orange: "संतरा",
        Peach: "आड़ू",
        Pepper: "मिर्च / शिमला मिर्च",
        Potato: "आलू",
        Raspberry: "रास्पबेरी",
        Soybean: "सोयाबीन",
        Squash: "कद्दू",
        Strawberry: "स्ट्रॉबेरी",
        Tomato: "टमाटर",
      },
      analyseBtn: "✨ AI से विश्लेषण करें",
      analysingBtn: "पत्ती का विश्लेषण हो रहा है...",
      chooseImageBtn: "📁 छवि चुनें",
      clearImageBtn: "छवि हटाएं",
      statusInitial: "शुरू करने के लिए एक छवि चुनें।",
      statusInvalidFile: "कृपया एक मान्य छवि फ़ाइल चुनें।",
      statusReadySuffix: "चुनी गई। विश्लेषण के लिए तैयार।",
      statusAnalysing: "AI मॉडल छवि की जांच कर रहा है। कृपया प्रतीक्षा करें।",
      statusComplete: "विश्लेषण सफलतापूर्वक पूरा हुआ।",
      statusErrorPrefix: "विश्लेषण नहीं हो सका:",
      reportTitle: "🧠 AI निदान रिपोर्ट",
      reportSub: "आपका पूर्वानुमान और अगले कदम यहाँ दिखाई देंगे।",
      emptyTitle: "आपकी पत्ती की छवि की प्रतीक्षा है",
      emptySub: "विश्लेषण के बाद रिपोर्ट यहाँ दिखाई देगी।",
      mostLikely: "सबसे संभावित पहचान",
      aiConfidencePrefix: "AI विश्वास स्तर:",
      causesTitle: "🦠 संभावित कारण",
      symptomsTitle: "🔎 सामान्य लक्षण",
      solutionTitle: "💊 सुझाया गया समाधान",
      preventionTitle: "🛡️ रोकथाम",
      noteTitle: "⚠️ महत्वपूर्ण नोट",
      defaultNote:
        "AI परिणाम केवल सुझाव हैं, प्रयोगशाला निदान नहीं। गंभीर या अनिश्चित मामलों की पुष्टि स्थानीय कृषि अधिकारी से करें।",
      photoTipsTitle: "अच्छी फोटो कैसे लें",
      photoTipsSub: "सटीक AI निदान के लिए फोटो सुझाव",
      tips: [
        "प्रभावित पत्ती की फोटो लें",
        "प्राकृतिक दिन की रोशनी का उपयोग करें",
        "कैमरा फोकस में रखें",
        "यदि ज्ञात हो तो फसल का नाम चुनें",
      ],
    },
    pests: {
      title: "🐛 कीट पहचान और जानकारी",
      subtitle: "सामान्य कीट उदाहरण, लक्षण और खेत निगरानी मार्गदर्शन",
      signsLabel: "लक्षण:",
      firstStepsLabel: "प्रारंभिक कदम:",
      pestTag: "कीट",
      diseaseTag: "रोग",
      cards: [
        {
          title: "माहू (Aphids)",
          signs: "छोटे कीड़े, मुड़ी हुई पत्तियाँ और चिपचिपा पदार्थ।",
          firstSteps:
            "नई वृद्धि की जांच करें और मित्र कीटों को बढ़ावा दें। उपयुक्त नियंत्रण के लिए कृषि विशेषज्ञ से पूछें।",
          isDisease: false,
        },
        {
          title: "सफेद मक्खी (Whiteflies)",
          signs: "पत्तियाँ हिलाने पर छोटे सफेद कीड़े उड़ते हैं।",
          firstSteps:
            "पत्तियों के नीचे की सतह की जांच करें और नियमित निगरानी रखें।",
          isDisease: false,
        },
        {
          title: "फॉल आर्मीवर्म (Fall armyworm)",
          signs: "विशेषकर मक्का के गोभ में कटी-फटी पत्तियाँ और खाने के निशान।",
          firstSteps:
            "पौधों की जांच करें और तुरंत स्थानीय कृषि सलाह लें।",
          isDisease: false,
        },
        {
          title: "तना छेदक (Stem borer)",
          signs: "सूखे केंद्रीय अंकुर, तनों में छेद या बुरादा।",
          firstSteps:
            "प्रभावित तनों की जांच करें और कृषि अधिकारी से फसल-विशिष्ट सलाह लें।",
          isDisease: false,
        },
        {
          title: "पत्ती धब्बा रोग",
          signs: "पत्तियों पर भूरे, काले या हल्के धब्बे।",
          firstSteps:
            "प्रभावित अवशेषों को सुरक्षित हटाएं और पानी की छींटों से बचें।",
          isDisease: true,
        },
        {
          title: "चूर्णिल आसिता",
          signs: "पत्तियों की सतह पर सफेद पाउडर जैसे धब्बे।",
          firstSteps: "हवा का प्रवाह बढ़ाएं और अत्यधिक नमी से बचें।",
          isDisease: true,
        },
      ],
    },
    treatment: {
      title: "💊 उपचार सुझाव",
      subtitle: "एकीकृत कीट प्रबंधन (IPM) सामान्य मार्गदर्शन",
      actionsTitle: "सुझाए गए प्रारंभिक कदम",
      actions: [
        {
          icon: "🔎",
          title: "समस्या की पुष्टि करें",
          detail: "उपचार से पहले लक्षणों की तुलना करें और विशेषज्ञ से पुष्टि लें।",
        },
        {
          icon: "✂️",
          title: "प्रभावित हिस्से सुरक्षित हटाएं",
          detail:
            "आवश्यक होने पर अत्यधिक प्रभावित पत्तियों को हटाकर जिम्मेदारी से नष्ट करें।",
        },
        {
          icon: "🌿",
          title: "फसल की स्थिति सुधारें",
          detail: "उचित दूरी, जल निकासी और खेत की स्वच्छता बनाए रखें।",
        },
        {
          icon: "👨‍🌾",
          title: "कृषि विशेषज्ञ से परामर्श लें",
          detail: "अपनी फसल और क्षेत्र के अनुसार नियंत्रण विधि चुनें।",
        },
      ],
      safetyTitle: "सुरक्षा अनुस्मारक",
      safetyBody:
        "केवल अपुष्ट छवि परिणाम के आधार पर कीटनाशक का उपयोग न करें। हमेशा स्थानीय रूप से स्वीकृत उत्पाद लेबल, फसल-विशिष्ट निर्देश और सुरक्षा उपकरणों का पालन करें।",
      safetyTag: "किसान सुरक्षा सर्वोपरि",
    },
    weather: {
      title: "🌦️ मौसम निगरानी",
      subtitle: "लाइव स्थानीय मौसम डेटा और फसल स्वास्थ्य सलाह",
      searchPlaceholder: "शहर या कस्बे का नाम दर्ज करें (जैसे दिल्ली, चेन्नई)",
      searchBtn: "मौसम देखें",
      useLocationBtn: "📍 मेरा स्थान उपयोग करें",
      refreshBtn: "↻ रिफ्रेश",
      loadingText: "लाइव मौसम प्राप्त किया जा रहा है...",
      tempLabel: "तापमान",
      humidityLabel: "नमी",
      rainChanceLabel: "बारिश की संभावना",
      windLabel: "हवा की गति",
      liveValueLabel: "लाइव मान",
      locationLabel: "स्थान:",
      updatedLabel: "अपडेट:",
      tipsTitle: "मौसम और फसल स्वास्थ्य सलाह",
      highHumidityTip:
        "उच्च नमी (>75%) फफूंद जनित पत्ती धब्बा और चूर्णिल आसिता का जोखिम बढ़ाती है। शाम को ऊपर से सिंचाई से बचें और निचली पत्तियाँ जांचें।",
      rainTip:
        "आज बारिश की संभावना (>50%) अधिक है। सूखा मौसम होने तक पत्तियों पर छिड़काव टालें ताकि दवा बह न जाए।",
      highTempTip:
        "तेज गर्मी (>34°C) से पानी की कमी हो सकती है। सुबह जल्दी या शाम को सिंचाई करें।",
      favorableTip:
        "नियमित खेत निरीक्षण और फसल देखभाल के लिए वर्तमान मौसम अनुकूल है।",
      geoUnsupported: "इस ब्राउज़र में लोकेशन सेवा समर्थित नहीं है।",
      geoDenied:
        "लोकेशन अनुमति अस्वीकार की गई। आप ऊपर अपना शहर खोज सकते हैं।",
      conditions: {
        clear: "साफ आसमान",
        partlyCloudy: "आंशिक बादल",
        fog: "कोहरा",
        drizzle: "हल्की बूंदाबांदी",
        rain: "बारिश",
        thunderstorm: "आंधी-तूफान",
        snow: "बर्फबारी",
      },
    },
    reports: {
      title: "📊 फसल स्वास्थ्य रिपोर्ट",
      subtitle: "दर्ज फसल स्कैन और खेत स्वास्थ्य गतिविधि सारांश",
      printBtn: "रिपोर्ट प्रिंट करें",
      totalScansLabel: "कुल स्कैन",
      healthyChecksLabel: "स्वस्थ जांच",
      alertsLabel: "अलर्ट",
      healthyRatioLabel: "स्वस्थ जांच अनुपात",
      recentActivityTitle: "हाल की गतिविधि",
      colDate: "दिनांक",
      colActivity: "गतिविधि",
      colResult: "परिणाम",
      colStatus: "स्थिति",
      today: "आज",
      yesterday: "कल",
      earlier: "पहले",
      aiLeafScan: "AI पत्ती स्कैन",
      leafImageScan: "पत्ती छवि स्कैन",
      cropHealthCheck: "फसल स्वास्थ्य जांच",
      pestScouting: "कीट निगरानी",
      sampleLeafSpot: "पत्ती धब्बा अवलोकन",
      noVisibleSymptoms: "कोई दृश्य लक्षण नहीं",
      fieldInspectionReminder: "खेत निरीक्षण अनुस्मारक",
      statusReview: "समीक्षा",
      statusHealthy: "स्वस्थ",
      statusPending: "लंबित",
    },
    settings: {
      title: "⚙️ सेटिंग्स",
      subtitle: "अपने कृषि मित्र अनुभव को अनुकूलित करें",
      preferencesTitle: "ऐप प्राथमिकताएँ",
      languageLabel: "Language / மொழி / भाषा",
      languageSub: "अपनी पसंदीदा भाषा चुनें",
      notificationsLabel: "सूचनाएं",
      notificationsSub: "फसल अनुस्मारक और जोखिम अलर्ट",
      locationLabel: "लोकेशन सेवाएं",
      locationSub: "स्थानीय मौसम और क्षेत्रीय सलाह के लिए",
    },
    toasts: {
      accountCreated: "इस सत्र के लिए खाता बनाया गया",
      welcome: "कृषि मित्र में आपका स्वागत है!",
      invalidImage: "कृपया एक छवि फ़ाइल चुनें",
      imageLoaded: "छवि पूर्वावलोकन लोड हो गया",
      analysisCompleted: "AI विश्लेषण पूरा हुआ",
      languageUpdated: "पूरे ऐप की भाषा अपडेट हो गई",
      weatherUpdated: "लाइव मौसम अपडेट हो गया",
      locationEnabled: "लाइव मौसम के लिए लोकेशन सेवा चालू की गई",
      locationDisabled: "लोकेशन सेवा बंद की गई",
      notificationsEnabled: "सूचनाएं चालू की गईं",
      notificationsDisabled: "सूचनाएं बंद की गईं",
    },
  },
};
