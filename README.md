# PhishGuard

PhishGuard is a phishing email analysis and awareness application. This branch
sets up the Person 2 dashboard, history, domain analysis, and recommendation
work.

## Current structure

- `backend/phishguard/domains.py` normalizes hostnames and returns cautious
  `unknown` reputation results until a real reputation provider is configured.
- `backend/phishguard/recommendations.py` creates indicator-based advice.
- `backend/phishguard/api.py` provides history, dashboard statistics, domain
  analysis, and recommendation endpoints over the shared MongoDB collection.
- `frontend/src/pages/` contains the dashboard, history, and awareness pages.

## Local setup

Backend (Python 3.10+):

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python app.py
```

Set `MONGODB_URI` and `MONGODB_DATABASE` in `backend/.env` before using history
or statistics. Flask reads environment variables supplied by the shell; load
`.env` with your preferred local environment manager.

Frontend (Node.js):

```powershell
cd frontend
npm install
npm run dev
```

Set `VITE_API_BASE` to override the default `http://localhost:5000/api` URL.
When the API is unavailable, the dashboard and history pages show clearly
labeled sample data.

## Person 2 API contract

- `GET /api/history?limit=50` returns `{ "items": [...] }`.
- `GET /api/history/<analysis_id>` returns one record.
- `GET /api/dashboard/stats` returns `total_analyzed`, `risk_counts`,
  `risk_distribution`, and `recent_activity`.
- `POST /api/domain-analysis` accepts `{ "urls": ["https://example.org"] }`.
- `POST /api/recommendations` accepts `{ "indicators": [...] }`.
- `GET /api/health` checks Flask availability.

The expected analysis fields are `analysis_id`, `sender`, `subject`,
`risk_score`, `classification`, `indicators`, `extracted_urls`,
`domain_analysis`, `recommendations`, and `analyzed_at`. The history API omits
`email_body`. Coordinate field names and MongoDB collection choice with Person
1 before integrating their analyzer or storage code.
