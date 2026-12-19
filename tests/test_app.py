import json
import unittest
from datetime import datetime, timedelta
from unittest.mock import patch

from app import CITIES, KOREA_TIMEZONE, create_app


class WeatherAppTests(unittest.TestCase):
    def setUp(self):
        self.app = create_app()
        self.client = self.app.test_client()

    def test_homepage_renders_city_choices(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("서울".encode(), response.data)
        self.assertIn("제주".encode(), response.data)
        self.assertIn("과거 날씨 비교".encode(), response.data)
        self.assertIn("외출 날씨 계획".encode(), response.data)

    def test_unknown_city_is_rejected(self):
        response = self.client.get("/api/weather?city=unknown")
        self.assertEqual(response.status_code, 400)
        self.assertIn("error", response.get_json())

    def test_compare_rejects_overlapping_periods(self):
        response = self.client.get(
            "/api/compare?city=seoul&first_start=2025-01-01&first_end=2025-01-10"
            "&second_start=2025-01-10&second_end=2025-01-20"
        )
        self.assertEqual(response.status_code, 400)
        self.assertIn("겹치지", response.get_json()["error"])

    @patch("app.urlopen")
    def test_compare_returns_observation_summaries(self, urlopen):
        class FakeResponse:
            def __enter__(self):
                return self

            def __exit__(self, *_args):
                return None

            def read(self):
                return (
                    b'{"daily":{"time":["2025-01-01"],"temperature_2m_max":[8],'
                    b'"temperature_2m_min":[-2],"precipitation_sum":[1.5]},'
                    b'"hourly":{"relative_humidity_2m":[50,70]}}'
                )

        urlopen.side_effect = [FakeResponse(), FakeResponse()]
        today = datetime.now(KOREA_TIMEZONE).date()
        first = (today - timedelta(days=14)).isoformat()
        second = (today - timedelta(days=380)).isoformat()
        response = self.client.get(
            f"/api/compare?city=busan&first_start={first}&first_end={first}"
            f"&second_start={second}&second_end={second}"
        )

        self.assertEqual(response.status_code, 200)
        payload = response.get_json()
        self.assertEqual(payload["city"], CITIES["busan"])
        self.assertEqual(payload["first"]["summary"]["average_high"], 8)
        self.assertEqual(payload["first"]["summary"]["average_humidity"], 60)
        self.assertEqual(payload["first"]["summary"]["total_rainfall"], 1.5)
        self.assertEqual(urlopen.call_count, 2)

    def test_plan_rejects_dates_outside_forecast_horizon(self):
        now = datetime.now(KOREA_TIMEZONE).replace(minute=0, second=0, microsecond=0)
        start = (now + timedelta(days=16)).replace(tzinfo=None)
        end = start + timedelta(hours=1)
        response = self.client.get(
            f"/api/plan?city=seoul&start={start.isoformat(timespec='minutes')}"
            f"&end={end.isoformat(timespec='minutes')}"
        )
        self.assertEqual(response.status_code, 400)
        self.assertIn("16일", response.get_json()["error"])

    @patch("app.urlopen")
    def test_plan_returns_hourly_conditions_and_temperature_extremes(self, urlopen):
        now = datetime.now(KOREA_TIMEZONE).replace(minute=0, second=0, microsecond=0)
        start = (now + timedelta(hours=2)).replace(tzinfo=None)
        end = (now + timedelta(hours=4)).replace(tzinfo=None)
        times = [
            (start + timedelta(hours=offset)).isoformat(timespec="minutes")
            for offset in range(3)
        ]

        class FakeResponse:
            def __enter__(self):
                return self

            def __exit__(self, *_args):
                return None

            def read(self):
                return json.dumps({"hourly": {
                    "time": times,
                    "temperature_2m": [10, 18, 14],
                    "apparent_temperature": [9, 17, 13],
                    "relative_humidity_2m": [60, 50, 55],
                    "precipitation_probability": [0, 20, 10],
                    "precipitation": [0, 0.2, 0],
                    "weather_code": [0, 61, 2],
                    "wind_speed_10m": [5, 8, 7],
                }}).encode()

        urlopen.return_value = FakeResponse()
        response = self.client.get(
            f"/api/plan?city=seoul&start={start.isoformat(timespec='minutes')}"
            f"&end={end.isoformat(timespec='minutes')}"
        )

        self.assertEqual(response.status_code, 200)
        payload = response.get_json()
        self.assertEqual(payload["hottest"]["temperature"], 18)
        self.assertEqual(payload["coldest"]["temperature"], 10)
        self.assertEqual(len(payload["hours"]), 3)

    @patch("app.urlopen")
    def test_weather_endpoint_returns_selected_city_and_forecast(self, urlopen):
        class FakeResponse:
            def __enter__(self):
                return self

            def __exit__(self, *_args):
                return None

            def read(self):
                return b'{"current":{"temperature_2m":18},"daily":{"time":["2026-12-11"]}}'

        urlopen.return_value = FakeResponse()
        from app import _weather_cache

        _weather_cache.pop("busan", None)
        response = self.client.get("/api/weather?city=busan")
        self.assertEqual(response.status_code, 200)
        payload = response.get_json()
        self.assertEqual(payload["city"], CITIES["busan"])
        self.assertEqual(payload["weather"]["current"]["temperature_2m"], 18)
        urlopen.assert_called_once()


if __name__ == "__main__":
    unittest.main()
