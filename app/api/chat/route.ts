import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  const { message, forecast } = await request.json()

  try {
    const systemMessage = forecast ? `You are an AI Weather Sage. Based on the following weather forecast data, provide a friendly 'Daily Vibe' summary or answer the user's question about the weather. Forecast: ${JSON.stringify(forecast)}` : 'You are an AI Weather Sage. Provide friendly weather-related advice.'

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemMessage },
        { role: 'user', content: message }
      ],
    })

    return NextResponse.json({ response: completion.choices[0].message.content })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get AI response' }, { status: 500 })
  }
}