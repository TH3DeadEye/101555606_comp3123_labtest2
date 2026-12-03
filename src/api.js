import axios from 'axios'

const KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

export async function getWeather(city) {
  if (!KEY) {
    throw new Error('No API key found. Add VITE_OPENWEATHER_API_KEY to your .env file.')
  }
  try {
    const { data } = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: { q: city, appid: KEY, units: 'metric' },
    })
    return data
  } catch (err) {
    if (err.response?.status === 404) throw new Error(`Could not find "${city}".`)
    if (err.response?.status === 401) throw new Error('The API key was rejected. New keys can take a while to start working.')
    throw new Error('Could not reach the weather service.')
  }
}
