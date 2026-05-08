# AI Weather System

A full-stack Next.js application for weather forecasting with AI integration.

## Features

- Live weather data from OpenWeather API
- AI Weather Sage chat interface for friendly weather summaries
- Smart Plan feature to predict best times for activities
- Dynamic UI that changes colors based on temperature and sky conditions

## Setup

1. Install Node.js (version 18 or higher) from https://nodejs.org/
2. Install dependencies: `npm install`
3. Set up environment variables in `.env.local`:
   - `OPENWEATHER_API_KEY`: Get from https://openweathermap.org/api
   - `OPENAI_API_KEY`: Get from https://platform.openai.com/
4. Run the development server: `npm run dev`

## Usage

- Enter a city to get current weather and forecast
- Use the AI Weather Sage to chat about weather or get daily vibes
- Plan activities with the Smart Plan feature

## Technologies

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- OpenWeather API
- OpenAI API