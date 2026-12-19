import json
import logging
import time
from datetime import date, datetime, timedelta, timezone
from urllib.error import URLError
from urllib.parse import urlencode
from urllib.request import urlopen

from flask import Flask, jsonify, render_template, request


CITIES = {
    "seoul": {"name": "서울", "english_name": "Seoul", "latitude": 37.5665, "longitude": 126.9780},
    "busan": {"name": "부산", "english_name": "Busan", "latitude": 35.1796, "longitude": 129.0756},
    "incheon": {"name": "인천", "english_name": "Incheon", "latitude": 37.4563, "longitude": 126.7052},
    "daegu": {"name": "대구", "english_name": "Daegu", "latitude": 35.8714, "longitude": 128.6014},
    "jeju": {"name": "제주", "english_name": "Jeju", "latitude": 33.4996, "longitude": 126.5312},
}

OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast"
ARCHIVE_METEO_URL = "https://archive-api.open-meteo.com/v1/archive"
CACHE_SECONDS = 600
_weather_cache = {}
KOREA_TIMEZONE = timezone(timedelta(hours=9))


def fetch_weather_data(base_url, params):
    with urlopen(f"{base_url}?{urlencode(params)}", timeout=12) as response:
        return json.loads(response.read().decode("utf-8"))


def parse_date_range(start_value, end_value):
    if not start_value or not end_value:
        raise ValueError("두 날짜를 모두 입력해 주세요.")
    start = date.fromisoformat(start_value)
    end = date.fromisoformat(end_value)
    if start.isoformat() != start_value or end.isoformat() != end_value:
        raise ValueError("날짜를 YYYY-MM-DD 형식으로 입력해 주세요.")
    if end < start:
        raise ValueError("종료일은 시작일보다 빠를 수 없습니다.")
    if (end - start).days >= 366:
        raise ValueError("각 비교 기간은 최대 366일까지 선택할 수 있습니다.")
    return start, end


def summarize_period(data):
    daily = data["daily"]
    highs = daily["temperature_2m_max"]
    lows = daily["temperature_2m_min"]
    rainfall = daily["precipitation_sum"]
    humidity_values = [
        value for value in data["hourly"]["relative_humidity_2m"] if value is not None
    ]
    valid_days = [
        index for index, value in enumerate(highs)
        if value is not None and lows[index] is not None
    ]
    if not valid_days:
        raise ValueError("선택한 기간의 관측 자료가 없습니다.")

    rain_days = sum(
        1 for value in rainfall if value is not None and value >= 1
    )
    highest_index = max(valid_days, key=lambda index: highs[index])
    lowest_index = min(valid_days, key=lambda index: lows[index])
    return {
        "days": len(valid_days),
        "average_high": round(sum(highs[index] for index in valid_days) / len(valid_days), 1),
        "average_low": round(sum(lows[index] for index in valid_days) / len(valid_days), 1),
        "average_humidity": (
            round(sum(humidity_values) / len(humidity_values))
            if humidity_values else None
        ),
        "total_rainfall": round(sum(value or 0 for value in rainfall), 1),
        "rainy_days": rain_days,
        "highest": {"date": daily["time"][highest_index], "temperature": highs[highest_index]},
        "lowest": {"date": daily["time"][lowest_index], "temperature": lows[lowest_index]},
    }


def create_app():
    app = Flask(__name__)
    app.logger.setLevel(logging.INFO)

    @app.get("/")
    def index():
        return render_template("index.html", cities=CITIES)

    @app.get("/api/weather")
    def weather():
        city_key = request.args.get("city", "seoul").lower()
        city = CITIES.get(city_key)
        if city is None:
            return jsonify({"error": "지원하지 않는 도시입니다."}), 400

        now = time.time()
        cached = _weather_cache.get(city_key)
        if cached and now - cached[0] < CACHE_SECONDS:
            return jsonify(cached[1])

        try:
            data = fetch_weather_data(OPEN_METEO_URL, {
                "latitude": city["latitude"],
                "longitude": city["longitude"],
                "current": (
                    "temperature_2m,relative_humidity_2m,apparent_temperature,"
                    "is_day,precipitation,weather_code,wind_speed_10m"
                ),
                "hourly": (
                    "temperature_2m,weather_code,relative_humidity_2m,"
                    "precipitation_probability,precipitation"
                ),
                "daily": (
                    "weather_code,temperature_2m_max,temperature_2m_min,"
                    "precipitation_sum,precipitation_probability_max,sunrise,sunset,uv_index_max"
                ),
                "timezone": "Asia/Seoul",
                "forecast_days": 7,
            })
        except (URLError, TimeoutError, json.JSONDecodeError) as error:
            app.logger.warning("Weather provider request failed for %s: %s", city_key, error)
            return jsonify({"error": "날씨 정보를 가져오지 못했습니다. 잠시 후 다시 시도해 주세요."}), 502

        result = {"city": city, "weather": data, "updated_at": int(now)}
        _weather_cache[city_key] = (now, result)
        return jsonify(result)

    @app.get("/api/compare")
    def compare():
        city_key = request.args.get("city", "seoul").lower()
        city = CITIES.get(city_key)
        if city is None:
            return jsonify({"error": "지원하지 않는 도시입니다."}), 400
        try:
            first_start, first_end = parse_date_range(
                request.args.get("first_start"), request.args.get("first_end")
            )
            second_start, second_end = parse_date_range(
                request.args.get("second_start"), request.args.get("second_end")
            )
        except ValueError as error:
            return jsonify({"error": str(error)}), 400

        latest_available = datetime.now(KOREA_TIMEZONE).date() - timedelta(days=5)
        if first_end > latest_available or second_end > latest_available:
            return jsonify({
                "error": "과거 관측 비교는 데이터 지연을 고려해 오늘보다 5일 이전까지 선택할 수 있습니다."
            }), 400
        if first_start <= second_end and second_start <= first_end:
            return jsonify({"error": "비교할 두 기간이 서로 겹치지 않도록 선택해 주세요."}), 400

        def period_params(start, end):
            return {
                "latitude": city["latitude"],
                "longitude": city["longitude"],
                "start_date": start.isoformat(),
                "end_date": end.isoformat(),
                "daily": (
                    "temperature_2m_max,temperature_2m_min,"
                    "precipitation_sum,wind_speed_10m_max"
                ),
                "hourly": "relative_humidity_2m",
                "timezone": "Asia/Seoul",
            }

        try:
            first_data = fetch_weather_data(
                ARCHIVE_METEO_URL, period_params(first_start, first_end)
            )
            second_data = fetch_weather_data(
                ARCHIVE_METEO_URL, period_params(second_start, second_end)
            )
            first_summary = summarize_period(first_data)
            second_summary = summarize_period(second_data)
        except (URLError, TimeoutError, json.JSONDecodeError, KeyError, ValueError) as error:
            app.logger.warning("Historical weather comparison failed for %s: %s", city_key, error)
            return jsonify({
                "error": "과거 날씨 자료를 가져오지 못했습니다. 날짜를 확인한 뒤 다시 시도해 주세요."
            }), 502

        return jsonify({
            "city": city,
            "first": {
                "start": first_start.isoformat(),
                "end": first_end.isoformat(),
                "summary": first_summary,
            },
            "second": {
                "start": second_start.isoformat(),
                "end": second_end.isoformat(),
                "summary": second_summary,
            },
        })

    @app.get("/api/plan")
    def plan():
        city_key = request.args.get("city", "seoul").lower()
        city = CITIES.get(city_key)
        if city is None:
            return jsonify({"error": "지원하지 않는 도시입니다."}), 400
        try:
            start_value = request.args.get("start", "")
            end_value = request.args.get("end", "")
            start = datetime.fromisoformat(start_value)
            end = datetime.fromisoformat(end_value)
        except ValueError:
            return jsonify({"error": "외출 시작과 종료 시간을 입력해 주세요."}), 400
        if start.tzinfo or end.tzinfo:
            return jsonify({"error": "시간은 대한민국 현지 시간으로 입력해 주세요."}), 400
        if start.minute or end.minute or start.second or end.second:
            return jsonify({"error": "시간대별 예보를 위해 정각 단위로 선택해 주세요."}), 400
        now = datetime.now(KOREA_TIMEZONE).replace(tzinfo=None, minute=0, second=0, microsecond=0)
        if start <= now or end <= start:
            return jsonify({"error": "외출 시간은 현재 이후이며 종료 시간은 시작 시간 이후여야 합니다."}), 400
        if end.date() > now.date() + timedelta(days=15):
            return jsonify({"error": "예보는 오늘부터 16일 이내의 외출 일정만 확인할 수 있습니다."}), 400

        try:
            data = fetch_weather_data(OPEN_METEO_URL, {
                "latitude": city["latitude"],
                "longitude": city["longitude"],
                "hourly": (
                    "temperature_2m,apparent_temperature,relative_humidity_2m,"
                    "precipitation_probability,precipitation,weather_code,wind_speed_10m"
                ),
                "timezone": "Asia/Seoul",
                "forecast_days": 16,
            })
        except (URLError, TimeoutError, json.JSONDecodeError) as error:
            app.logger.warning("Outdoor forecast request failed for %s: %s", city_key, error)
            return jsonify({"error": "외출 시간대의 예보를 가져오지 못했습니다. 잠시 후 다시 시도해 주세요."}), 502

        hourly = data.get("hourly", {})
        entries = []
        for index, timestamp in enumerate(hourly.get("time", [])):
            forecast_time = datetime.fromisoformat(timestamp)
            if start <= forecast_time <= end:
                entries.append({
                    "time": timestamp,
                    "temperature": hourly["temperature_2m"][index],
                    "feels_like": hourly["apparent_temperature"][index],
                    "humidity": hourly["relative_humidity_2m"][index],
                    "rain_probability": hourly["precipitation_probability"][index],
                    "rainfall": hourly["precipitation"][index],
                    "weather_code": hourly["weather_code"][index],
                    "wind_speed": hourly["wind_speed_10m"][index],
                })
        if not entries:
            return jsonify({"error": "선택한 시간의 예보 자료가 없습니다. 날짜와 시간을 다시 확인해 주세요."}), 502

        hottest = max(entries, key=lambda entry: entry["temperature"])
        coldest = min(entries, key=lambda entry: entry["temperature"])
        return jsonify({
            "city": city,
            "start": start.isoformat(timespec="minutes"),
            "end": end.isoformat(timespec="minutes"),
            "hottest": hottest,
            "coldest": coldest,
            "hours": entries,
        })

    return app


app = create_app()


if __name__ == "__main__":
    app.run(debug=True)
