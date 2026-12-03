import { adviceFor } from '../helpers'

export default function WeatherCard({ weather }) {
  const { name, sys, main, wind } = weather
  const [condition] = weather.weather
  const { jacket, tips } = adviceFor(weather)

  return (
    <section className="card">
      <p className="place">
        {name}, {sys.country}
      </p>
      <h2 className="answer">{jacket ? 'Yes, take a jacket.' : 'No jacket today.'}</h2>
      {tips.length > 0 && <p className="tips">{tips.join(' ')}</p>}

      <div className="now">
        <img
          src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
          alt={condition.description}
          width="100"
          height="100"
        />
        <div>
          <span className="temp">{Math.round(main.temp)}°C</span>
          <span className="desc">{condition.description}</span>
        </div>
      </div>

      <ul className="stats">
        <li>
          Feels like <b>{Math.round(main.feels_like)}°C</b>
        </li>
        <li>
          Humidity <b>{main.humidity}%</b>
        </li>
        <li>
          Wind <b>{Math.round(wind.speed * 3.6)} km/h</b>
        </li>
      </ul>
    </section>
  )
}
