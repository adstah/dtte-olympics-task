# FootyScores — Paris 2024 Olympic Games Football Endpoint Generator

A web application that retrieves football match data from the official Paris 2024 Olympic Games competition schedule, generates expected API endpoints in the FootyScores format, and provides tools for reviewing and exporting the results.

Built with Next.js 16, React 19, Tailwind CSS 4 and shadcn/ui.

## Installation

```bash
npm install
```

## Running (development)

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Building & running (production)

```bash
npm run build
npm start
```

## How data is retrieved and parsed

1. The application fetches the football schedule index from the official Olympic Games API:
   `SCH_StartList~comp=OG2024~disc=FBL~lang=ENG.json`
2. Match codes are extracted from the schedule. Entries containing `VICT` (victory ceremonies) and entries without a start time are filtered out.
3. For each match code, detailed results are fetched in parallel via:
   `RES_ByRSC_H2H~comp=OG2024~disc=FBL~rscResult={matchCode}~lang=ENG.json`
4. Each response is parsed into the FootyScores format:
   - **Teams**: resolved from `HOME_AWAY` event unit entries.
   - **Score**: extracted from period data (`TOT` for full-time, `H1` for half-time).
   - **Scorers**: extracted from play-by-play actions where `SHOT`+`GOAL` or `PEN`+`GOAL`. Assist is included only when present (omitted from output otherwise).
   - **Lineups**: built from team athletes, split into starting XI (via `STARTER=Y`) and bench. Sorted by shirt number.
   - **Status**: mapped from source codes (`FINISHED` → `FT`, `RUNNING` → `LIVE`, `SCHEDULED` → `NS`, etc.).
   - **Venue/city**: venue description is taken directly; city is extracted from the location description string.
   - **Competition**: hardcoded as `"Olympic Games Football"` / `"Paris 2024"` since all matches belong to the same competition. Round is taken from `eventUnit.longDescription`.

## Endpoint ordering

Matches are sorted in **ascending order by kickoff time** (earliest first). When two or more matches share the same kickoff time, they are further sorted by their **match ID** (`_id`, lexicographic via `localeCompare`) to guarantee deterministic output.

The match ID (e.g. `FBLMTEAM11------------GPB-000100--`) is the `eventUnitCode` from the Olympic Games data source. It uniquely identifies each match and is used internally for routing (`/api/matches/{id}`), but is excluded from the exported JSON to match the expected FootyScores endpoint structure. This approach is based on the fact, that it's already a known and used standard which is populated further.

## Assumptions regarding missing or inconsistent data

- **Player positions** are limited to `GK`, `DF`, `MF`, `FW` — the Olympic Games API does not provide granular positions (e.g. `RB`, `CB`, `CM`). This is a data source limitation.
- **Goal types** are limited to `open_play` and `penalty`. The source data does not distinguish headers, free kicks, or other sub-types of goals.
- **Assist** is only included in the scorer entry when an assisting player is recorded in the play-by-play data. When no assist is present, the `assist` field is omitted entirely (not set to `null`).
- **Coach** may be `null` for some teams if the source data does not include a head coach entry.
- **Matches without resolvable home/away sides** (e.g. corrupt or incomplete data) are silently excluded from the output (`parseMatchResult` returns `null`).

## Features

- **Match list** — all football matches displayed in an expandable accordion, each titled with its generated API endpoint path.
- **Match details** — expanding an item reveals competition info, venue, kickoff, score (with half-time), goal scorers, and full lineups for both teams.
- **JSON export (all)** — download all matches as a single JSON file via the "Download JSON" button at the top.
- **JSON export (single)** — download an individual match JSON via the button inside each expanded item.
- **Raw JSON preview** — each match shows its raw JSON representation inline.
- **Live JSON comparison** (bonus) — paste a FootyScores JSON into the textarea and click "Compare" to see a structural diff (powered by jsondiffpatch). Reports either a visual diff or a confirmation that the JSON matches perfectly.
- **Loading state** — skeleton placeholder loader shown while data is being fetched (via React Suspense).
- **Empty state** — clear message when no matches are found.
- **Error state** — error boundary with a "Try again" button if data fetching fails.

## API routes

| Route                          | Description                             |
| ------------------------------ | --------------------------------------- |
| `GET /api/matches`             | Returns all matches as JSON             |
| `GET /api/matches/export`      | Downloads all matches as `matches.json` |
| `GET /api/matches/[id]/export` | Downloads a single match as `{id}.json` |

## Additional notes

- Data is fetched on-demand when the page is first visited, then cached in-memory for the lifetime of the server process. This simple caching approach assumes the underlying Olympic schedule data is static. An alternative would be to use Next.js `fetch` with `{ next: { revalidate } }` if periodic re-fetching were needed, or the `experimental.useCache` directive (commented out in `next.config.ts`).
- An alternative architecture would be to fetch and generate all data at build time (`getStaticProps` / static generation), since the Paris 2024 data is historical and immutable. The current approach fetches at runtime intentionally, as the assignment does not specify whether the data source should be treated as static or dynamic.
- Pagination and filtering and virtualization are not implemented — the full list of ~60 matches is small enough to render in a single view.
- No Swagger/OpenAPI documentation is provided for the API routes, as they serve primarily as internal export endpoints.
- For larger-scale data processing, an asynchronous pipeline with workers and queues would be more appropriate.
- JSON exports could be pre-computed, stored in S3, and served via presigned URLs to offload work from the server.
- components/ui contains shadcn components only, that's why there's second ui-custom folder that is dedicated for building our own ui elements.
