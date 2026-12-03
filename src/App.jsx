import { useEffect, useState } from 'react'
import { Subject, from, of } from 'rxjs'
import { catchError, debounceTime, filter, map, switchMap, tap } from 'rxjs/operators'
import { getWeather } from './api'
import { themeFor } from './helpers'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'

export default function App() {
  const [search$] = useState(() => new Subject())
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  // Every search goes through one stream. switchMap drops old requests
  // when a newer search comes in, and debounceTime ignores rapid clicks.
  useEffect(() => {
    const sub = search$
      .pipe(
        map((city) => city.trim()),
        filter(Boolean),
        debounceTime(300),
        tap(() => {
          setLoading(true)
          setError('')
        }),
        switchMap((city) =>
          from(getWeather(city)).pipe(
            catchError((err) => {
              setError(err.message)
              return of(null)
            })
          )
        )
      )
      .subscribe((data) => {
        if (data) setWeather(data)
        setLoading(false)
      })

    search$.next('Toronto')
    return () => sub.unsubscribe()
  }, [search$])

  return (
    <main className="app" data-theme={themeFor(weather)}>
      <h1 className="title">Jacket Check</h1>
      <SearchBar onSearch={(city) => search$.next(city)} />

      <div aria-live="polite">
        {loading && <p className="note">Looking outside...</p>}
        {error && <p className="note error">{error}</p>}
      </div>

      {weather && <WeatherCard weather={weather} />}
    </main>
  )
}
