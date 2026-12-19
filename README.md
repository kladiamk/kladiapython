# South Korea Weather Dashboard

A Flask weather website for Seoul, Busan, Incheon, Daegu, and Jeju. It provides current conditions and forecasts, historical period comparisons, and hourly weather planning for outdoor activities. The interface supports Korean and English.

## Runtime environment

- Python 3.12 or later
- Flask 3.x
- HTML, CSS, and vanilla JavaScript
- Open-Meteo Forecast and Historical Weather APIs
- No database is used; current weather responses are cached in process memory for 10 minutes.

## Setup and run

From the project root:

```bash
python -m venv .venv
```

Activate the virtual environment:

```bash
# macOS / Linux
source .venv/bin/activate

# Windows PowerShell
.venv\Scripts\Activate.ps1
```

Install dependencies and start the application:

```bash
pip install -r requirements.txt
flask --app app run --host 0.0.0.0 --port 60500
```

Open <http://localhost:60500>. An internet connection is required to fetch weather data.

## Main demo situations

1. **Normal run:** Select a city and check current conditions, the 7-day forecast, historical comparisons, or an outdoor plan within the next 16 days.
2. **Historical comparison:** Compare two non-overlapping date periods. Each period can be up to 366 days; data is available only through five days ago to account for archive delays.
3. **Invalid input:** Request `/api/weather?city=unknown`, choose a historical period longer than 366 days or overlapping comparison periods, or plan an outing beyond the forecast horizon. The application rejects invalid requests with an error response.
4. **Concurrent transactions / rollback:** Not applicable. This project has no database or persistent write operations. Concurrent read requests may cause duplicate weather-provider requests on a cache miss, but do not modify user data.

## Tests

Run the automated tests with:

```bash
python -m unittest discover -s tests -v
```

The test suite covers the homepage, city validation, historical comparison, forecast limits, and hourly-plan temperature extremes. Provider responses are mocked in tests.

## Project documents

- User scenarios: [`docs/kladia_user-scenario.md`](docs/kladia_user-scenario.md)
- Requirements and test results: [`docs/kladia_spec.xlsx`](docs/kladia_spec.xlsx)
- Final report source: [`docs/kladia_report.tex`](docs/kladia_report.tex)
- Final report PDF: [`docs/kladia_report.pdf`](docs/kladia_report.pdf)
- Report screenshots: [`docs/screenshots/`](docs/screenshots/)
- Presentation slides (PDF): [`slides/kladia_presentation.pdf`](slides/kladia_presentation.pdf)
- Editable presentation source: [`slides/kladia_presentation.odp`](slides/kladia_presentation.odp)

## Repository and demo video

- Repository: <https://github.com/kladiamk/kladiapython>
- Demo video: <https://drive.google.com/file/d/1ki6gXMv1MnrS68EpOqYygXW4pLFdzwYc/view?usp=sharing> (Google Drive access should be set to "Anyone with the link can view.")
