import { useState, useEffect } from 'react'

interface WeatherData {
  main: { temp: number }
  weather: [{ main: string, description: string }]
  name: string
}

interface Props {
  city: string
  onData: (data: WeatherData | null) => void
}

export default function WeatherDisplay({ city, onData }: Props) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (city) {
      setLoading(true)
      fetch(`/api/weather?city=${city}`)
        .then(res => res.json())
        .then(data => {
          if (data.error) {
            setWeather(null)
            onData(null)
          } else {
            setWeather(data)
            onData(data)
          }
          setLoading(false)
        })
        .catch(() => {
          setWeather(null)
          onData(null)
          setLoading(false)
        })
    }
  }, [city, onData])

  if (loading) return <div className="text-white">Loading weather...</div>
  if (!weather) return <div className="text-white">Failed to load weather. Check API key.</div>

  return (
    <div className="bg-white/20 p-6 rounded-lg shadow-lg backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-white mb-4">{weather.name}</h2>
      <p className="text-white text-lg">Temperature: {Math.round(weather.main.temp)}°C</p>
      <p className="text-white text-lg capitalize">Condition: {weather.weather[0].description}</p>
    </div>
  )
}