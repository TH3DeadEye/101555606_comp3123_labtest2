# Jacket Check

A small React weather app that answers one question: do I need a jacket?

Search any city and it shows the current temperature, conditions, and icon, plus a plain yes or no on the jacket. The page colors change with the weather (sunny, night, cloudy, rainy, storm, snow, mist).

COMP 3123 Lab Test 2.

- Live app: https://101555606-comp3123-labtest2.vercel.app
- Repo: https://github.com/TH3DeadEye/101555606_comp3123_labtest2

## API

[OpenWeatherMap](https://openweathermap.org/current), current weather endpoint (`/data/2.5/weather`). Requests use `units=metric`, so temperatures come back in Celsius.

## Setup

1. Get a free key from OpenWeatherMap.
2. Install and add the key:

```bash
npm install
cp .env.example .env
# put your key in .env as VITE_OPENWEATHER_API_KEY
```

3. Run it:

```bash
npm run dev
```

Other commands: `npm run build` for a production build, `npm test` for the helper tests.

## How it maps to the lab

- **State:** `useState` holds the weather, the loading flag, and the error message.
- **Effects:** `useEffect` in `App.jsx` sets up the search stream and loads Toronto on start.
- **Props:** `App` passes `onSearch` to `SearchBar` and the weather data to `WeatherCard`.
- **RxJS:** searches go into a `Subject`. `debounceTime` ignores rapid clicks and `switchMap` drops an old request when a newer search comes in.
- **API calls:** axios, in `src/api.js`.

## Screenshots

Put them in `docs/screenshots/` and link them here.

## Notes

- A jacket is suggested when the "feels like" temperature is under 15°C. Rain, snow, and strong wind add a tip.
- The key is read from `.env`, which is not committed. On Vercel, add `VITE_OPENWEATHER_API_KEY` under Environment Variables.
- Requests use https instead of the http URL in the lab handout, because the deployed site is served over https and browsers block mixed content.
- New OpenWeatherMap keys can take a bit to activate, so a 401 right after signing up is normal.
