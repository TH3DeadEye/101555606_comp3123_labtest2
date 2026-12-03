import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onSearch(city)
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search a city"
        aria-label="City name"
      />
      <button>Check</button>
    </form>
  )
}
