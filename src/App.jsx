import { useState } from 'react'

import './App.css'

function App() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSearch() 
  { 
    if(!city)
      {
        setError("Please Enter a city Name")
        return
      }
    setLoading(true)
    try {
      const response = await fetch (`https://wttr.in/${city}?format=j1`)
      const data = await response.json()
      setWeather(data)
      setError(null)
    }catch (err)
    {
      setError('Could not fetch weather')
      setWeather(null)
    } finally
    {
      setLoading(false)
    }
  }
  return (
    <div className='weather-app'>
    <h1>Weather App</h1>
    <input onChange={(e) => setCity(e.target.value)} value={city}  type ="text" placeholder= "Enter City"></input>
    <button onClick={handleSearch}>Search</button>
    {loading && <p>Loading...</p>}

    {weather && (
  <div>
    <p>Temperature: {weather.current_condition[0].temp_C}°C</p>
    <p>Condition: {weather.current_condition[0].weatherDesc[0].value}</p>
  </div>
)}
{error && <p>{error}</p>}

    </div>
  )
}

export default App
