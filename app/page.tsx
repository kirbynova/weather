'use client'

import { useState, useEffect } from 'react'
import WeatherDisplay from '../components/WeatherDisplay'
import ChatInterface from '../components/ChatInterface'
import SmartPlan from '../components/SmartPlan'

export default function Home() {
  const [city, setCity] = useState('London')
  const [inputCity, setInputCity] = useState('London')
  const [weather, setWeather] = useState<any>(null)
  const [forecast, setForecast] = useState<any>(null)

  useEffect(() => {
    if (city) {
      fetch(`/api/forecast?city=${city}`)
        .then(res => res.json())
        .then(data => {
          if (!data.error) {
            setForecast(data)
          }
        })
        .catch(() => setForecast(null))
    }
  }, [city])

  const getBgClass = (weather: any) => {
    if (!weather) return 'bg-gradient-to-br from-blue-400 to-purple-600'

    const temp = weather.main.temp
    const condition = weather.weather[0].main

    if (condition === 'Clear') {
      return temp > 25 ? 'bg-gradient-to-br from-yellow-400 to-orange-500' : temp > 15 ? 'bg-gradient-to-br from-blue-300 to-cyan-400' : 'bg-gradient-to-br from-blue-500 to-indigo-600'
    }
    if (condition === 'Rain' || condition === 'Drizzle') {
      return 'bg-gradient-to-br from-blue-600 to-slate-700'
    }
    if (condition === 'Clouds') {
      return 'bg-gradient-to-br from-gray-400 to-gray-600'
    }
    if (condition === 'Snow') {
      return 'bg-gradient-to-br from-white to-gray-200'
    }
    return 'bg-gradient-to-br from-gray-500 to-gray-700'
  }

  return (
    <main className={`min-h-screen ${getBgClass(weather)} p-8 transition-all duration-1000`}>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-white text-center mb-8">AI Weather System</h1>
        
        <div className="flex justify-center mb-8">
          <input
            type="text"
            value={inputCity}
            onChange={(e) => setInputCity(e.target.value)}
            className="p-2 rounded-l w-64"
            placeholder="Enter city"
          />
          <button
            onClick={() => setCity(inputCity)}
            className="bg-green-500 text-white px-4 py-2 rounded-r hover:bg-green-600"
          >
            Update
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <WeatherDisplay city={city} onData={setWeather} />
          <ChatInterface forecast={forecast} />
          <SmartPlan forecast={forecast} />
        </div>
      </div>
    </main>
  )
}