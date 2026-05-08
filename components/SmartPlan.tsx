import { useState } from 'react'

interface Props {
  forecast: any
}

export default function SmartPlan({ forecast }: Props) {
  const [activity, setActivity] = useState('')
  const [plan, setPlan] = useState('')
  const [loading, setLoading] = useState(false)

  const getPlan = async () => {
    if (!activity.trim() || !forecast) return
    setLoading(true)
    try {
      const message = `Based on this weather forecast, what is the best time slot for ${activity}?`
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, forecast })
      })
      const data = await res.json()
      setPlan(data.response)
    } catch (error) {
      setPlan('Sorry, couldn\'t generate a plan.')
    }
    setLoading(false)
  }

  return (
    <div className="bg-white/20 p-6 rounded-lg shadow-lg backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-white mb-4">Smart Plan</h2>
      <input
        type="text"
        value={activity}
        onChange={(e) => setActivity(e.target.value)}
        className="w-full p-2 rounded mb-4"
        placeholder="Enter activity (e.g., Outdoor Wedding)"
      />
      <button
        onClick={getPlan}
        className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 mb-4"
        disabled={!forecast || loading}
      >
        {loading ? 'Planning...' : 'Get Best Time'}
      </button>
      {plan && (
        <div className="bg-white/10 p-4 rounded text-white">
          <h3 className="font-bold mb-2">Recommended Plan:</h3>
          <p>{plan}</p>
        </div>
      )}
    </div>
  )
}