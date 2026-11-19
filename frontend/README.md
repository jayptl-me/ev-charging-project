# Charging Station Management - frontend

Vue 3 single-page app for the Charging Station Management System. Renders an
interactive Mapbox map of charging stations and talks to the backend REST API
in `../backend`.

## Stack

- Vue 3 with Vue Router
- Mapbox GL JS and `@mapbox/mapbox-gl-geocoder`
- Tailwind CSS
- Axios API client (`src/utils/api.js`)
- Vite dev server on port 3000

## Setup

```sh
npm install
cp .env.example .env
```

Set `VITE_API_BASE_URL` to the backend API (for example
`http://localhost:5002/api`) and `VITE_MAPBOX_ACCESS_TOKEN` to a Mapbox
token.

## Commands

```sh
npm run dev       # dev server on http://localhost:3000
npm run build     # production build
npm run preview   # preview the production build
```

## License

Apache-2.0 - see [LICENSE](../LICENSE) and [NOTICE](../NOTICE).
