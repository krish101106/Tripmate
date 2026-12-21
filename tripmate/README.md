# TripMate

Explore 12 Indian destinations, customise a solo itinerary or plan a group trip. The frontend uses React, Vite, Tailwind CSS and React Router.

## Run locally

Use Node.js 22.12 or later. From this directory run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` for a production bundle, `npm run preview` to serve it and `npm run lint` for code checks. Configure deployed hosts to serve index.html for React Router routes.

## Data and persistence

Destination templates live in src/data/templates.js. Sample groups and their proposed departures live in src/data/mockGroups.js and src/data/groupDepartures.js. The services in src/services provide local data access. VITE_API_BASE_URL reserves the API base URL for future integration.

Choosing a travel mode creates a local draft. Save Draft commits edits. Find Travel Companions also saves edits before switching modes. My Trips supports reopening and deleting plans. Published demo groups appear in this browser’s group discovery. Clearing site storage removes local plans and saved destinations. Authentication forms validate example input locally.

Destination images and fonts ship with the app. Photo credits and licences are listed in public/credits.txt.
