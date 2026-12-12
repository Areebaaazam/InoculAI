# InoculAI

InoculAI is a defensive cybersecurity project that helps people notice
social-engineering signals and practise verifying requests independently.

**[Open the public Decision Lab](https://areebaaazam.github.io/InoculAI/)**

## Public Decision Lab

The public website is a self-contained, browser-only rehearsal. Work through
three fictional case summaries: an unexpected account notice, a changed
supplier payment, and a document permissions request. Each choice explains
what makes a verification step stronger or weaker. The site takes no
messages from visitors, makes no model calls, and does not run the FastAPI
backend. Reset clears the current rehearsal, and reloading starts fresh.

## Local application

The repository also contains a separate FastAPI application for synthetic,
defensive evaluation. This breakdown describes the code in the repository;
only the static rehearsal runs on GitHub Pages.

| Layer | Implementation | Role |
| --- | --- | --- |
| Public rehearsal | HTML, CSS, JavaScript on GitHub Pages | Three guided cases, immediate rationale and in-page progress. No application data is sent. |
| Local service | FastAPI, Uvicorn and Pydantic | Serves the local interface and validates structured requests and responses. |
| SENTINEL | Conservative classifier | Flags possible scam or prompt-injection signals in synthetic inputs for review rather than treating a verdict as proof. |
| Signal review | Extractor and campaign grouping | Organises fictional observations and related cases for defensive review. |
| Training and feedback | Bounded rehearsal, validation and scoring | Practises independent verification and reports the tactics observed in the rehearsal. |
| Storage and inference | SQLite, scripted mode, optional Featherless integration | Scripted evaluation is local and the default. Configured live mode sends model requests to Featherless. |

The project does not send messages to people, open links from messages,
handle real credentials, or perform transactions. Use fictional data for
the local application as well as for the public rehearsal.

## Built With

- Python 3.11+
- FastAPI and Uvicorn
- Pydantic contracts
- SQLite for local persistence and model-result caching
- HTTPX for Featherless API calls
- Pytest for automated tests
- Plain HTML, CSS, and JavaScript for the local frontend

## Getting Started

Create an environment, install dependencies, run the tests, and start the
server:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m pytest -q
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

Open <http://127.0.0.1:8000>. The API documentation is available at
<http://127.0.0.1:8000/docs>.

The default mode is `rehearsal`; it needs no credentials and makes no model
calls. To use live Featherless inference, stop the server, configure the
following variables, and start it again:

```powershell
$env:INOCULAI_MODE = 'live'
$env:FEATHERLESS_BASE_URL = 'https://api.featherless.ai/v1'
$env:FEATHERLESS_MODEL = 'YOUR_FEATHERLESS_MODEL_ID'
$env:FEATHERLESS_API_KEY = 'YOUR_FEATHERLESS_API_KEY'
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

Set `SENTINEL_CACHE_ONLY=1` to prevent uncached model calls. Use
`INOCULAI_DATA_PATH` and `SENTINEL_CACHE_PATH` to select alternate local data
and classifier-cache files.

To run the small scanner demo:

```powershell
python sentinel.py --prime-demo
python sentinel.py --demo
python eval_harness.py docs/fixtures/eval_smoke.csv --cache-only
```

## Copyright and reuse

© 2026 Areeba Azam. All rights reserved for the portions she owns. No
open-source license is granted. Outside what applicable law or GitHub’s
Terms allow, obtain written permission before copying, modifying,
redistributing, or otherwise reusing those materials. Third-party materials
retain their existing terms.
