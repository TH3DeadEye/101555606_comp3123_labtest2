export function themeFor(weather) {
  if (!weather) return 'sunny'
  const { main, icon } = weather.weather[0]
  const night = icon.endsWith('n')
  if (main === 'Clear') return night ? 'night' : 'sunny'
  if (main === 'Clouds') return 'cloudy'
  if (main === 'Rain' || main === 'Drizzle') return 'rainy'
  if (main === 'Thunderstorm') return 'storm'
  if (main === 'Snow') return 'snowy'
  return 'misty'
}

export function adviceFor(weather) {
  const main = weather.weather[0].main
  const feels = weather.main.feels_like
  const tips = []

  if (['Rain', 'Drizzle', 'Thunderstorm'].includes(main)) tips.push('Bring an umbrella.')
  if (main === 'Snow') tips.push('Wear boots.')
  if (weather.wind.speed > 8) tips.push('It is windy, so a shell helps.')
  if (feels <= -10) tips.push('Add a hat and gloves.')

  return { jacket: feels < 15, tips }
}
