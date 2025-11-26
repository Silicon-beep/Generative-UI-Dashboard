# 🚀 Generative UI Dashboard

A **Personal Intelligence Dashboard** that dynamically generates interactive UI components based on natural language input. Built with Next.js, Vercel AI SDK, and Google Gemini 2.5 Flash.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss)

## ✨ Features

- **Generative UI**: The AI doesn't just respond with text—it generates interactive dashboard components on the fly
- **Trip Planning**: Ask "Plan a trip to Tokyo" and get a map, packing list, and budget calculator
- **Task Management**: Create interactive checklists with progress tracking
- **Glass Morphism Design**: Modern, polished UI with gradient backgrounds and smooth animations
- **Streaming Responses**: Watch your dashboard build itself in real-time

## 🎯 The Concept

This project demonstrates "Generative UI"—moving beyond traditional chat interfaces into dynamic, context-aware dashboards. When a user says "I need to plan a trip to Tokyo," the app generates:

- 🗺️ **Map Widget** - Interactive destination preview
- ✅ **Checklist Widget** - Packing list with progress tracking
- 💰 **Budget Widget** - Expense calculator with visual breakdown

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4 with custom glass morphism effects
- **AI**: Vercel AI SDK with Google Gemini 2.5 Flash
- **Streaming**: Server Actions with RSC (React Server Components)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Google Generative AI API key ([Get one here](https://aistudio.google.com/app/apikey))

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Silicon-beep/Generative-UI-Dashboard.git
   cd Generative-UI-Dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create your environment file:
   ```bash
   cp .env.example .env.local
   ```

4. Add your Google API key to `.env.local`:
   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 💡 Example Prompts

- "Plan a trip to Tokyo"
- "Create a workout routine"
- "Help me budget for a new laptop"

## 📁 Project Structure

```
src/
├── app/
│   ├── actions.tsx      # Server actions with AI streaming
│   ├── page.tsx         # Main chat interface
│   ├── layout.tsx       # Root layout with AI provider
│   └── globals.css      # Global styles & glass morphism
└── components/
    └── dashboard/
        ├── map-widget.tsx       # Map component
        ├── checklist-widget.tsx # Interactive checklist
        └── budget-widget.tsx    # Budget calculator
```

## 🔑 Key Concepts

### Structured Output with Tools
The AI uses function calling to return structured JSON that maps to React components:

```typescript
tools: {
  planTrip: {
    parameters: z.object({
      location: z.string(),
      packingList: z.array(z.string()),
      budget: z.object({...})
    }),
    generate: async (params) => <TripDashboard {...params} />
  }
}
```

### Streaming UI
Components are streamed from the server using `streamUI` from the Vercel AI SDK, providing real-time feedback as the AI generates content.

## 📄 License

MIT

## 🙏 Acknowledgments

- [Vercel AI SDK](https://ai-sdk.dev/) for the streaming UI primitives
- [Google Gemini](https://ai.google.dev/) for the language model
- [Tailwind CSS](https://tailwindcss.com/) for styling
