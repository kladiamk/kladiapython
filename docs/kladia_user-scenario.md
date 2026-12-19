# User Scenarios — South Korea Weather Dashboard

## Scope and assumptions

- The user has access to the website and an internet connection.
- Supported locations are Seoul, Busan, Incheon, Daegu, and Jeju.
- Weather data is provided by Open-Meteo.
- The application has no user accounts and does not store user-entered information.

## Scenario 1: Check today's weather

**Primary actor:** Visitor

**Goal:** Check current and near-term weather for a supported city.

1. The visitor opens the dashboard.
2. The visitor selects a city, for example Busan.
3. The browser requests the city's current conditions and forecast.
4. The application displays the current temperature, feels-like temperature, humidity, rain chance, wind, rainfall, UV index, sunrise/sunset, hourly forecast, and seven-day forecast.
5. The visitor may switch the interface between Korean and English.

**Expected result:** The selected city is highlighted and its weather information is shown. Current city responses may be served from a ten-minute in-memory cache.

## Scenario 2: Compare two historical periods

**Primary actor:** Visitor

**Goal:** Compare historical weather for a city across two dates or ranges.

1. The visitor selects a city and opens **Historical Comparison**.
2. The visitor chooses a day, month, or year preset, or enters two date ranges.
3. The visitor submits the comparison.
4. The application validates that both ranges are valid, non-overlapping, no longer than 366 days, and no more recent than the supported archive window.
5. The application requests daily temperature and rainfall and hourly humidity from the historical weather provider.
6. The page shows average highs/lows, average humidity, total rainfall, rainy days, and the hottest/coldest dates for each period.

**Expected result:** The comparison page shows a summary and the difference between periods. Recent archive data may be delayed by about five days.

## Scenario 3: Plan an outdoor outing

**Primary actor:** Visitor

**Goal:** Review weather during a planned outing.

1. The visitor selects a supported city and opens **Outdoor Planner**.
2. The visitor enters a future start and end time on the hour.
3. The visitor submits the plan.
4. The application requests hourly forecast data for the selected period.
5. The page highlights the warmest and coldest hours and lists hourly conditions, temperature, feels-like temperature, humidity, rain probability, rainfall, and wind speed.

**Expected result:** The visitor can identify likely conditions during the outing. Forecasts are limited to the next 16 days.

## Scenario 4: Invalid input or unavailable provider (exception)

**Primary actor:** Visitor

**Goal:** Understand and correct a request that cannot be fulfilled.

1. The visitor submits an unsupported city, overlapping comparison ranges, an invalid date order, or an outing outside the forecast window; alternatively, the weather provider is unavailable.
2. The server validates the input before requesting data where possible.
3. Invalid input receives an HTTP 400 response. Provider/network failures receive an HTTP 502 response.
4. The interface displays an error message instead of presenting a fabricated weather result.

**Expected result:** The visitor sees an actionable error. The application does not write or partially update database records because it has no database or persistent write operations.
