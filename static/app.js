const statusMessage = document.querySelector("#status-message");
const weatherContent = document.querySelector("#weather-content");
const cityButtons = [...document.querySelectorAll(".city-button")];
const pageTabs = [...document.querySelectorAll(".page-tab")];
const translations = {
  ko: {
    brand: "날씨", brandLight: ", 오늘", homeLabel: "오늘의 날씨 홈",
    koreaWeather: "대한민국 날씨", cityPicker: "도시 선택", weatherFeatures: "날씨 기능",
    headline: "날씨를 확인하고, 미리 계획해 보세요.",
    introCopy: "도시를 선택해 현재 날씨, 과거 기록, 외출 시간대 예보를 확인하세요.",
    tabWeather: "오늘 날씨", tabCompare: "과거 날씨 비교", tabPlanner: "외출 날씨 계획",
    currentWeather: "현재 날씨", feelsLike: "체감", todaysTemperature: "오늘의 기온",
    sunrise: "일출", sunset: "일몰", updated: "업데이트", weatherDetails: "오늘의 날씨 정보",
    current: "현재 기준", humidity: "습도", relativeHumidity: "상대 습도",
    rainChance: "강수 확률", todayForecast: "오늘 예상", wind: "바람", windSpeed: "풍속",
    expectedRainfall: "예상 강수량", todayTotal: "오늘 누적", uvIndex: "자외선 지수",
    todayMax: "오늘 최고", feelsTemperature: "체감 온도", hourlyForecast: "시간대별 예보",
    hourlySubline: "오늘의 기온과 강수 확률", weeklyWeather: "주간 날씨",
    nextSevenDays: "앞으로 7일", compareHeading: "다른 시기의 날씨와 비교하기",
    compareIntro: "날짜 범위를 직접 고르거나 빠른 비교를 선택하세요. 과거 관측 기준이며 최근 5일은 자료가 아직 완성되지 않을 수 있어요.",
    comparisonPresets: "비교 기간 빠른 선택", presetDay: "하루 비교", presetMonth: "한 달 비교",
    presetYear: "1년 비교", periodA: "기간 A", periodB: "기간 B", startDate: "시작일",
    endDate: "종료일", compareButton: "날씨 비교하기",
    compareDataNote: "과거 일별 기온·강수량 및 시간별 습도 · 데이터 제공",
    plannerHeading: "외출 시간대의 날씨 미리 보기",
    plannerIntro: "장소와 시간을 입력하면 시간별 날씨와 가장 덥거나 추운 시점을 알려드려요.",
    outingStart: "외출 시작", outingEnd: "외출 종료", plannerButton: "외출 날씨 확인하기",
    forecastCaveat: "예보는 오늘부터 16일 이내 일정만 제공됩니다. 먼 미래의 날씨는 실제 예보가 아니므로 이 도구에서는 보여주지 않아요.",
    plannerDataNote: "시간별 기온·체감 온도·습도·강수 확률·풍속 · 데이터 제공",
    weatherDataBy: "날씨 데이터 제공", timezoneLabel: "대한민국 표준시 · Asia/Seoul",
    emptyHourly: "시간대별 예보를 표시할 수 없습니다.", now: "지금", today: "오늘",
    hourSuffix: "시", loadingWeather: "날씨 정보를 불러오고 있어요...",
    weatherUnavailable: "날씨 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
    compareLoading: "과거 날씨 자료를 비교하고 있어요.", compareUnavailable: "날씨 비교에 실패했습니다.",
    plannerLoading: "선택한 시간의 예보를 확인하고 있어요.",
    plannerUnavailable: "외출 예보를 불러오지 못했습니다.",
    averageHigh: "평균 최고 기온", averageLow: "평균 최저 기온", averageHumidity: "평균 습도",
    totalRainfall: "누적 강수량", rainyDays: "비가 온 날", noData: "자료 없음",
    comparisonResult: "선택한 기간의 날씨 비교", observations: "관측",
    metric: "항목", difference: "차이 (A − B)", hottestDay: "가장 더운 날",
    coldestDay: "가장 추운 날", warmestTime: "가장 따뜻한 시간", coldestTime: "가장 추운 시간",
    hourlyWeather: "시간별 예상 날씨", feels: "체감", humiditySuffix: "습도",
    windSuffix: "바람", forecastHours: "시간", switchLanguage: "Switch to English",
  },
  en: {
    brand: "Weather", brandLight: ", Today", homeLabel: "Weather home",
    koreaWeather: "South Korea Weather", cityPicker: "Choose a city", weatherFeatures: "Weather tools",
    headline: "Check the weather. Plan ahead.",
    introCopy: "Choose a city for current conditions, historical comparisons, and outdoor forecasts.",
    tabWeather: "Today", tabCompare: "Historical Comparison", tabPlanner: "Outdoor Planner",
    currentWeather: "Current weather", feelsLike: "Feels like", todaysTemperature: "Today's range",
    sunrise: "Sunrise", sunset: "Sunset", updated: "Updated", weatherDetails: "Today's Details",
    current: "Current", humidity: "Humidity", relativeHumidity: "Relative humidity",
    rainChance: "Rain chance", todayForecast: "Today's forecast", wind: "Wind", windSpeed: "Wind speed",
    expectedRainfall: "Expected rainfall", todayTotal: "Today's total", uvIndex: "UV index",
    todayMax: "Today's maximum", feelsTemperature: "Feels-like temperature", hourlyForecast: "Hourly Forecast",
    hourlySubline: "Today's temperature and chance of rain", weeklyWeather: "Weekly Forecast",
    nextSevenDays: "Next 7 days", compareHeading: "Compare weather across time",
    compareIntro: "Choose date ranges or a quick comparison. Historical observations may be incomplete for the most recent five days.",
    comparisonPresets: "Quick comparison ranges", presetDay: "Compare a day", presetMonth: "Compare a month",
    presetYear: "Compare a year", periodA: "Period A", periodB: "Period B", startDate: "Start date",
    endDate: "End date", compareButton: "Compare weather",
    compareDataNote: "Historical daily temperatures and rainfall, plus hourly humidity · Data by",
    plannerHeading: "Plan around the weather",
    plannerIntro: "Choose a location and time to see hourly conditions and the warmest and coldest hours.",
    outingStart: "Start of outing", outingEnd: "End of outing", plannerButton: "Check outing forecast",
    forecastCaveat: "Forecasts are available for the next 16 days only. Weather farther in the future is uncertain, so it isn't shown as a forecast.",
    plannerDataNote: "Hourly temperature, feels-like temperature, humidity, rain chance, and wind · Data by",
    weatherDataBy: "Weather data by", timezoneLabel: "Korea Standard Time · Asia/Seoul",
    emptyHourly: "Hourly forecast is unavailable.", now: "Now", today: "Today",
    hourSuffix: ":00", loadingWeather: "Loading weather...",
    weatherUnavailable: "Unable to load weather. Please try again shortly.",
    compareLoading: "Comparing historical weather...", compareUnavailable: "Weather comparison failed.",
    plannerLoading: "Checking the forecast for your selected time...",
    plannerUnavailable: "Unable to load the outing forecast.",
    averageHigh: "Average high", averageLow: "Average low", averageHumidity: "Average humidity",
    totalRainfall: "Total rainfall", rainyDays: "Rainy days", noData: "No data",
    comparisonResult: "Weather comparison", observations: "days observed",
    metric: "Metric", difference: "Difference (A − B)", hottestDay: "Hottest day",
    coldestDay: "Coldest day", warmestTime: "Warmest hour", coldestTime: "Coldest hour",
    hourlyWeather: "Hourly forecast", feels: "Feels", humiditySuffix: "humidity",
    windSuffix: "wind", forecastHours: "hours", switchLanguage: "Switch to Korean",
  },
};
const errorTranslations = {
  "지원하지 않는 도시입니다.": "This city is not supported.",
  "날씨 정보를 가져오지 못했습니다. 잠시 후 다시 시도해 주세요.": "Unable to fetch weather. Please try again shortly.",
  "두 날짜를 모두 입력해 주세요.": "Please enter both dates.",
  "날짜를 YYYY-MM-DD 형식으로 입력해 주세요.": "Enter dates in YYYY-MM-DD format.",
  "종료일은 시작일보다 빠를 수 없습니다.": "The end date must be on or after the start date.",
  "각 비교 기간은 최대 366일까지 선택할 수 있습니다.": "Each comparison period can be up to 366 days.",
  "과거 관측 비교는 데이터 지연을 고려해 오늘보다 5일 이전까지 선택할 수 있습니다.": "Historical comparisons are available up to five days ago because of reporting delays.",
  "비교할 두 기간이 서로 겹치지 않도록 선택해 주세요.": "Choose two comparison periods that do not overlap.",
  "과거 날씨 자료를 가져오지 못했습니다. 날짜를 확인한 뒤 다시 시도해 주세요.": "Unable to fetch historical weather. Check the dates and try again.",
  "외출 시작과 종료 시간을 입력해 주세요.": "Enter the start and end times for your outing.",
  "시간은 대한민국 현지 시간으로 입력해 주세요.": "Enter times in South Korea local time.",
  "시간대별 예보를 위해 정각 단위로 선택해 주세요.": "Choose times on the hour for the hourly forecast.",
  "외출 시간은 현재 이후이며 종료 시간은 시작 시간 이후여야 합니다.": "The outing must start in the future and end after it starts.",
  "예보는 오늘부터 16일 이내의 외출 일정만 확인할 수 있습니다.": "Forecasts are available for outings within the next 16 days.",
  "외출 시간대의 예보를 가져오지 못했습니다. 잠시 후 다시 시도해 주세요.": "Unable to fetch the outing forecast. Please try again shortly.",
  "선택한 시간의 예보 자료가 없습니다. 날짜와 시간을 다시 확인해 주세요.": "No forecast is available for that time. Check the date and time.",
};
const requestedLanguage = new URLSearchParams(location.search).get("lang");
const savedLanguage = localStorage.getItem("weather-language");
let currentLanguage = ["ko", "en"].includes(requestedLanguage)
  ? requestedLanguage
  : (["ko", "en"].includes(savedLanguage) ? savedLanguage : "ko");
let currentWeatherPayload = null;
let currentComparePayload = null;
let currentPlannerPayload = null;
let selectedCity = "seoul";

const weatherTypes = [
  { max: 0, label: { ko: "맑음", en: "Clear" }, icon: "☀️" },
  { max: 1, label: { ko: "대체로 맑음", en: "Mostly clear" }, icon: "🌤️" },
  { max: 2, label: { ko: "구름 조금", en: "Partly cloudy" }, icon: "⛅" },
  { max: 3, label: { ko: "흐림", en: "Overcast" }, icon: "☁️" },
  { max: 49, label: { ko: "안개", en: "Fog" }, icon: "🌫️" },
  { max: 59, label: { ko: "이슬비", en: "Drizzle" }, icon: "🌦️" },
  { max: 69, label: { ko: "비", en: "Rain" }, icon: "🌧️" },
  { max: 79, label: { ko: "눈", en: "Snow" }, icon: "🌨️" },
  { max: 84, label: { ko: "소나기", en: "Rain showers" }, icon: "🌦️" },
  { max: 94, label: { ko: "눈 소나기", en: "Snow showers" }, icon: "🌨️" },
  { max: 99, label: { ko: "뇌우", en: "Thunderstorm" }, icon: "⛈️" },
];

function conditionFor(code) {
  return weatherTypes.find((condition) => code <= condition.max) || weatherTypes[weatherTypes.length - 1];
}

function t(key) {
  return translations[currentLanguage][key];
}

function cityName(city) {
  const button = cityButtons.find((item) => item.dataset.city === city.english_name.toLowerCase());
  return currentLanguage === "en" ? city.english_name : (button?.dataset.nameKo || city.name);
}

function translatedError(message, fallback) {
  if (!message) return fallback;
  return currentLanguage === "en" ? (errorTranslations[message] || fallback) : message;
}

function applyTranslations() {
  const locale = currentLanguage === "en" ? "en-US" : "ko-KR";
  document.documentElement.lang = currentLanguage;
  document.title = currentLanguage === "en" ? "Weather Today | South Korea Weather" : "오늘의 날씨 | 대한민국 날씨";
  document.querySelector("#page-description").content = currentLanguage === "en"
    ? "Current conditions, historical comparisons, and hourly outdoor forecasts for cities across South Korea."
    : "대한민국 주요 도시의 오늘 날씨와 주간 예보를 확인하세요.";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelector("#language-toggle").textContent = currentLanguage === "en" ? "한국어" : "English";
  document.querySelector("#language-toggle").setAttribute("aria-label", t("switchLanguage"));
  cityButtons.forEach((button) => {
    button.textContent = currentLanguage === "en" ? button.dataset.nameEn : button.dataset.nameKo;
  });
  const todayDate = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
    timeZone: "Asia/Seoul",
  }).format(new Date());
  document.querySelector("#today-date").textContent = todayDate;
  for (const [id, key] of [
    ["status-message", "loadingWeather"],
    ["compare-status", "compareLoading"],
    ["planner-status", "plannerLoading"],
  ]) {
    const status = document.querySelector(`#${id}`);
    if (!status.hidden) {
      status.textContent = status.classList.contains("error")
        ? translatedError(status.textContent, t("weatherUnavailable"))
        : t(key);
    }
  }
  if (currentWeatherPayload && !weatherContent.hidden) renderWeather(currentWeatherPayload);
  if (currentComparePayload && !document.querySelector("#compare-results").hidden) {
    renderComparison(currentComparePayload);
  }
  if (currentPlannerPayload && !document.querySelector("#planner-results").hidden) {
    renderPlanner(currentPlannerPayload);
  }
}

function formatTime(value) {
  return value?.slice(11, 16) || "--:--";
}

function formatDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12)).toLocaleDateString(currentLanguage === "en" ? "en-US" : "ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "long",
    timeZone: "Asia/Seoul",
  });
}

function setText(id, value) {
  document.querySelector(`#${id}`).textContent = value;
}

function dateInputValue(date) {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function shiftDate(value, days) {
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days, 12));
  return dateInputValue(date);
}

function shiftYear(value, years) {
  const [year, month, day] = value.split("-").map(Number);
  const lastDay = new Date(Date.UTC(year + years, month, 0)).getUTCDate();
  return `${year + years}-${String(month).padStart(2, "0")}-${String(Math.min(day, lastDay)).padStart(2, "0")}`;
}

function seoulDateParts() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  return Object.fromEntries(parts.map(({ type, value }) => [type, value]));
}

function seoulDateTimeParts() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  return Object.fromEntries(parts.map(({ type, value }) => [type, value]));
}

function initializeCompareForm() {
  const todayParts = seoulDateParts();
  const today = `${todayParts.year}-${todayParts.month}-${todayParts.day}`;
  const archiveLatest = shiftDate(today, -5);
  document.querySelectorAll("#compare-form input[type=date]").forEach((input) => {
    input.max = archiveLatest;
  });
  setComparisonPreset("month", archiveLatest);
}

function setComparisonPreset(preset, archiveLatest = shiftDate(
  `${seoulDateParts().year}-${seoulDateParts().month}-${seoulDateParts().day}`,
  -5,
)) {
  let firstStart;
  let firstEnd;
  if (preset === "day") {
    firstStart = archiveLatest;
    firstEnd = archiveLatest;
  } else if (preset === "year") {
    const firstYear = Number(archiveLatest.slice(0, 4)) - 1;
    firstStart = `${firstYear}-01-01`;
    firstEnd = `${firstYear}-12-31`;
  } else {
    const latest = new Date(`${archiveLatest}T12:00:00Z`);
    const year = latest.getUTCMonth() === 0 ? latest.getUTCFullYear() - 1 : latest.getUTCFullYear();
    const month = latest.getUTCMonth() === 0 ? 12 : latest.getUTCMonth();
    firstStart = `${year}-${String(month).padStart(2, "0")}-01`;
    firstEnd = dateInputValue(new Date(Date.UTC(year, month, 0, 12)));
  }
  const secondStart = shiftYear(firstStart, -1);
  const secondEnd = shiftYear(firstEnd, -1);
  document.querySelector("#first-start").value = firstStart;
  document.querySelector("#first-end").value = firstEnd;
  document.querySelector("#second-start").value = secondStart;
  document.querySelector("#second-end").value = secondEnd;
  document.querySelectorAll(".preset-button").forEach((button) => {
    const active = button.dataset.preset === preset;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function initializePlannerForm() {
  const now = seoulDateTimeParts();
  const localHour = Date.UTC(
    Number(now.year), Number(now.month) - 1, Number(now.day), Number(now.hour),
  );
  const start = new Date(localHour + 2 * 60 * 60 * 1000);
  const end = new Date(localHour + 4 * 60 * 60 * 1000);
  const formatDateTime = (date) => `${dateInputValue(date)}T${String(date.getUTCHours()).padStart(2, "0")}:00`;
  document.querySelector("#plan-start").value = formatDateTime(start);
  document.querySelector("#plan-end").value = formatDateTime(end);
}

function renderHourly(weather) {
  const currentTime = weather.current.time;
  const today = currentTime.slice(0, 10);
  const selected = weather.hourly.time
    .map((time, index) => ({ time, index }))
    .filter(({ time }) => time.startsWith(today) && time >= currentTime)
    .filter(({ index }) => Number(weather.hourly.time[index].slice(11, 13)) % 3 === 0)
    .slice(0, 7);
  if (!selected.length) {
    return `<p class="empty-note">${t("emptyHourly")}</p>`;
  }
  return selected.map(({ time, index }) => {
    const hour = Number(time.slice(11, 13));
    const condition = conditionFor(weather.hourly.weather_code[index]);
    const probability = weather.hourly.precipitation_probability[index];
    return `<div class="hour-item">
      <span class="hour-time">${hour === Number(currentTime.slice(11, 13)) ? t("now") : currentLanguage === "en" ? `${String(hour).padStart(2, "0")}:00` : `${String(hour).padStart(2, "0")}시`}</span>
      <span class="hour-icon" aria-hidden="true">${condition.icon}</span>
      <strong>${Math.round(weather.hourly.temperature_2m[index])}°</strong>
      <span class="hour-rain">☂ ${probability ?? 0}%</span>
    </div>`;
  }).join("");
}

function renderWeekly(weather) {
  return weather.daily.time.map((date, index) => {
    const [year, month, day] = date.split("-").map(Number);
    const weekday = new Intl.DateTimeFormat(currentLanguage === "en" ? "en-US" : "ko-KR", {
      weekday: "short",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(year, month - 1, day, 12)));
    const condition = conditionFor(weather.daily.weather_code[index]);
    const rain = weather.daily.precipitation_probability_max[index];
    return `<div class="week-item">
      <span class="week-day">${index === 0 ? t("today") : weekday}</span>
      <span class="week-date">${month}/${day}</span>
      <span class="week-condition"><span aria-hidden="true">${condition.icon}</span><span>${condition.label[currentLanguage]}</span></span>
      <span class="week-rain">☂ ${rain ?? 0}%</span>
      <span class="week-range"><strong>${Math.round(weather.daily.temperature_2m_max[index])}°</strong><span class="range-track"><i></i></span><span>${Math.round(weather.daily.temperature_2m_min[index])}°</span></span>
    </div>`;
  }).join("");
}

function renderWeather(payload) {
  currentWeatherPayload = payload;
  const { city, weather } = payload;
  const current = weather.current;
  const today = weather.daily;
  const condition = conditionFor(current.weather_code);
  const date = formatDate(current.time.slice(0, 10));
  const updated = new Date(payload.updated_at * 1000).toLocaleTimeString(currentLanguage === "en" ? "en-US" : "ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Seoul",
  });

  setText("city-name", cityName(city));
  setText("current-date", date);
  setText("current-temp", Math.round(current.temperature_2m));
  setText("current-condition", condition.label[currentLanguage]);
  setText("current-icon", condition.icon);
  setText("feels-like", `${Math.round(current.apparent_temperature)}°`);
  setText("detail-feels-like", `${Math.round(current.apparent_temperature)}°`);
  setText("today-high", `${Math.round(today.temperature_2m_max[0])}°`);
  setText("today-low", `${Math.round(today.temperature_2m_min[0])}°`);
  setText("humidity", `${current.relative_humidity_2m}%`);
  setText("rain-chance", `${today.precipitation_probability_max[0] ?? 0}%`);
  setText("wind-speed", `${Math.round(current.wind_speed_10m)} km/h`);
  setText("rain-amount", `${Number(today.precipitation_sum[0]).toFixed(1)} mm`);
  setText("uv-index", `${Math.round(today.uv_index_max[0])}`);
  setText("sunrise", formatTime(today.sunrise[0]));
  setText("sunset", formatTime(today.sunset[0]));
  setText("updated-at", updated);
  document.querySelector("#hourly-list").innerHTML = renderHourly(weather);
  document.querySelector("#weekly-list").innerHTML = renderWeekly(weather);
  statusMessage.hidden = true;
  weatherContent.hidden = false;
}

async function loadWeather(city) {
  selectedCity = city;
  cityButtons.forEach((button) => {
    const selected = button.dataset.city === city;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  statusMessage.hidden = false;
  statusMessage.classList.remove("error");
  statusMessage.textContent = t("loadingWeather");
  weatherContent.hidden = true;
  try {
    const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || t("weatherUnavailable"));
    }
    renderWeather(payload);
    const url = new URL(location.href);
    url.searchParams.set("city", city);
    url.searchParams.set("lang", currentLanguage);
    history.replaceState(null, "", url);
  } catch (error) {
    statusMessage.classList.add("error");
    statusMessage.textContent = translatedError(error.message, t("weatherUnavailable"));
  }
}

function displayPeriod(period) {
  return period.start === period.end
    ? formatDate(period.start)
    : `${formatDate(period.start)} – ${formatDate(period.end)}`;
}

function renderComparison(payload) {
  currentComparePayload = payload;
  const { first, second } = payload;
  const metrics = [
    { label: t("averageHigh"), key: "average_high", unit: "°C", digits: 1 },
    { label: t("averageLow"), key: "average_low", unit: "°C", digits: 1 },
    { label: t("averageHumidity"), key: "average_humidity", unit: "%", digits: 0 },
    { label: t("totalRainfall"), key: "total_rainfall", unit: "mm", digits: 1 },
    { label: t("rainyDays"), key: "rainy_days", unit: currentLanguage === "en" ? "days" : "일", digits: 0 },
  ];
  const formatMetric = (value, metric) => value === null
    ? t("noData")
    : `${Number(value).toFixed(metric.digits)} ${metric.unit}`;
  const rows = metrics.map((metric) => {
    const firstValue = first.summary[metric.key];
    const secondValue = second.summary[metric.key];
    const difference = firstValue === null || secondValue === null
      ? "—"
      : `${firstValue - secondValue > 0 ? "+" : ""}${(firstValue - secondValue).toFixed(metric.digits)} ${metric.unit}`;
    return `<tr>
      <th scope="row">${metric.label}</th>
      <td>${formatMetric(firstValue, metric)}</td>
      <td>${formatMetric(secondValue, metric)}</td>
      <td class="difference">${difference}</td>
    </tr>`;
  }).join("");
  const extreme = (label, record) => `<span>${label}: ${record.temperature}° (${formatDate(record.date)})</span>`;
  const city = cityName(payload.city);
  const results = document.querySelector("#compare-results");
  results.innerHTML = `
    <div class="results-heading">
      <div><p class="eyebrow">WEATHER COMPARISON · ${city}</p><h2>${t("comparisonResult")}</h2></div>
      <span class="sample-count">${first.summary.days} ${t("observations")} · ${second.summary.days} ${t("observations")}</span>
    </div>
    <div class="compare-period-labels">
      <strong><i class="period-marker first-marker"></i>${t("periodA")} <span>${displayPeriod(first)}</span></strong>
      <strong><i class="period-marker second-marker"></i>${t("periodB")} <span>${displayPeriod(second)}</span></strong>
    </div>
    <div class="table-wrap"><table class="comparison-table">
      <thead><tr><th>${t("metric")}</th><th>${t("periodA")}</th><th>${t("periodB")}</th><th>${t("difference")}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <div class="extreme-notes">
      <p><strong>${t("periodA")}</strong>${extreme(t("hottestDay"), first.summary.highest)}${extreme(t("coldestDay"), first.summary.lowest)}</p>
      <p><strong>${t("periodB")}</strong>${extreme(t("hottestDay"), second.summary.highest)}${extreme(t("coldestDay"), second.summary.lowest)}</p>
    </div>`;
  results.hidden = false;
}

async function submitComparison(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("#compare-status");
  const results = document.querySelector("#compare-results");
  const query = new URLSearchParams(new FormData(form));
  query.set("city", selectedCity);
  status.hidden = false;
  status.classList.remove("error");
  status.textContent = t("compareLoading");
  results.hidden = true;
  try {
    const response = await fetch(`/api/compare?${query}`);
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || t("compareUnavailable"));
    renderComparison(payload);
    status.hidden = true;
  } catch (error) {
    status.classList.add("error");
    status.textContent = translatedError(error.message, t("compareUnavailable"));
  }
}

function renderPlanner(payload) {
  currentPlannerPayload = payload;
  const conditionSummary = (entry) => conditionFor(entry.weather_code).label[currentLanguage];
  const hottest = payload.hottest;
  const coldest = payload.coldest;
  const hourlyRows = payload.hours.map((entry) => {
    const hour = Number(entry.time.slice(11, 13));
    const condition = conditionFor(entry.weather_code);
    const hourLabel = currentLanguage === "en"
      ? `${String(hour).padStart(2, "0")}:00`
      : `${String(hour).padStart(2, "0")}시`;
    return `<div class="plan-hour">
      <span class="plan-hour-time">${formatDate(entry.time.slice(0, 10))} · ${hourLabel}</span>
      <span class="plan-hour-condition"><i aria-hidden="true">${condition.icon}</i>${conditionSummary(entry)}</span>
      <strong>${Math.round(entry.temperature)}°</strong>
      <span>${t("feels")} ${Math.round(entry.feels_like)}°</span>
      <span class="plan-rain">☂ ${entry.rain_probability ?? 0}% · ${Number(entry.rainfall ?? 0).toFixed(1)} mm</span>
      <span>${Math.round(entry.humidity)}% ${t("humiditySuffix")} · ${Math.round(entry.wind_speed)} km/h ${t("windSuffix")}</span>
    </div>`;
  }).join("");
  const results = document.querySelector("#planner-results");
  results.innerHTML = `
    <div class="plan-summary">
      <article class="card temperature-extreme hot-extreme"><span>${t("warmestTime")}</span><strong>${Math.round(hottest.temperature)}°</strong><p>${formatDate(hottest.time.slice(0, 10))} ${hottest.time.slice(11, 16)} · ${conditionSummary(hottest)}</p></article>
      <article class="card temperature-extreme cold-extreme"><span>${t("coldestTime")}</span><strong>${Math.round(coldest.temperature)}°</strong><p>${formatDate(coldest.time.slice(0, 10))} ${coldest.time.slice(11, 16)} · ${conditionSummary(coldest)}</p></article>
    </div>
    <section class="card plan-timeline">
      <div class="results-heading"><div><p class="eyebrow">HOURLY FORECAST · ${cityName(payload.city)}</p><h2>${t("hourlyWeather")}</h2></div><span class="sample-count">${payload.hours.length} ${t("forecastHours")}</span></div>
      <div class="plan-hour-list">${hourlyRows}</div>
    </section>`;
  results.hidden = false;
}

async function submitPlan(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("#planner-status");
  const results = document.querySelector("#planner-results");
  const query = new URLSearchParams(new FormData(form));
  query.set("city", selectedCity);
  status.hidden = false;
  status.classList.remove("error");
  status.textContent = t("plannerLoading");
  results.hidden = true;
  try {
    const response = await fetch(`/api/plan?${query}`);
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || t("plannerUnavailable"));
    renderPlanner(payload);
    status.hidden = true;
  } catch (error) {
    status.classList.add("error");
    status.textContent = translatedError(error.message, t("plannerUnavailable"));
  }
}

cityButtons.forEach((button) => {
  button.addEventListener("click", () => loadWeather(button.dataset.city));
});

pageTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    pageTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", String(selected));
      document.querySelector(`#${item.getAttribute("aria-controls")}`).hidden = !selected;
    });
  });
});

document.querySelectorAll(".preset-button").forEach((button) => {
  button.addEventListener("click", () => setComparisonPreset(button.dataset.preset));
});
document.querySelector("#compare-form").addEventListener("submit", submitComparison);
document.querySelector("#planner-form").addEventListener("submit", submitPlan);
document.querySelector("#language-toggle").addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "ko" : "en";
  localStorage.setItem("weather-language", currentLanguage);
  const url = new URL(location.href);
  url.searchParams.set("lang", currentLanguage);
  history.replaceState(null, "", url);
  applyTranslations();
});
initializeCompareForm();
initializePlannerForm();

const initialCity = new URLSearchParams(location.search).get("city");
const supportedCity = cityButtons.some((button) => button.dataset.city === initialCity) ? initialCity : "seoul";
applyTranslations();
loadWeather(supportedCity);
