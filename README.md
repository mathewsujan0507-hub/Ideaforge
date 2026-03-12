# 🚀 IdeaForge — AI Content Brainstorming Web App

> Generate viral YouTube titles, hooks, and video ideas powered by **GPT-4o** and real **YouTube Data API v3** analytics.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-green?logo=openai)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 AI Title Generator | 10 viral YouTube titles per topic |
| ⚡ Hook Writer | 5 scroll-stopping video openers |
| 📋 Outline Builder | 3 full video outlines with timestamps |
| 📊 YouTube Analytics | Real views, likes, engagement per video |
| 🔥 Trending Analyzer | Sort by views, recency, engagement, likes |
| ✏️ Editable Workspace | Inline title editing + notes |
| 📌 Save Ideas | Persistent saved ideas with localStorage |
| 🎨 Modern SaaS UI | Dark theme, responsive, animated |

---

## 🗂 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout, fonts, toaster
│   ├── globals.css             # Tailwind + custom CSS
│   ├── page.tsx                # Home page (topic input)
│   ├── results/
│   │   └── page.tsx            # Results dashboard
│   ├── saved/
│   │   └── page.tsx            # Saved ideas workspace
│   └── api/
│       ├── generate/
│       │   └── route.ts        # POST /api/generate — OpenAI
│       └── youtube/
│           └── route.ts        # GET /api/youtube — YouTube Data API
├── components/
│   ├── layout/
│   │   └── Navbar.tsx          # Sticky navigation with saved count
│   ├── features/
│   │   ├── SearchInput.tsx     # Reusable search bar
│   │   ├── AIContentPanel.tsx  # Titles / hooks / outlines sections
│   │   ├── VideoGrid.tsx       # YouTube video cards
│   │   └── SortBar.tsx         # Sort controls
│   └── ui/
│       └── LoadingState.tsx    # Animated loading screen
├── hooks/
│   ├── useContentSearch.ts     # Parallel AI + YouTube fetching
│   └── useSavedIdeas.ts        # Saved ideas CRUD
├── lib/
│   └── store.ts                # Zustand stores (search + saved)
├── types/
│   └── index.ts                # All TypeScript interfaces
└── utils/
    └── index.ts                # Formatters, sorters, helpers
```

---

## 🛠 Setup Instructions

### 1. Clone and install

```bash
git clone https://github.com/yourusername/ai-content-brainstorm.git
cd ai-content-brainstorm
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
OPENAI_API_KEY=sk-your-key-here
YOUTUBE_API_KEY=AIza-your-key-here
```

### 3. Get API Keys

#### OpenAI API Key
1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Create a new secret key
3. Make sure your account has credits (gpt-4o-mini is very cheap ~$0.001/search)

#### YouTube Data API v3
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or use existing)
3. Enable **YouTube Data API v3** under APIs & Services
4. Create credentials → **API Key**
5. Optionally restrict the key to YouTube Data API for security

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔌 API Reference

### `POST /api/generate`

Generate viral titles, hooks, and outlines using OpenAI.

**Request body:**
```json
{
  "topic": "Morning routines of millionaires"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "titles": [
      "I Tried 5 Billionaire Morning Routines For 30 Days",
      "The $10M Morning Routine Nobody Talks About",
      ...
    ],
    "hooks": [
      "What if I told you that changing just 60 minutes of your morning could double your income in 6 months?",
      ...
    ],
    "outlines": [
      {
        "title": "Ultimate Billionaire Morning Stack",
        "sections": ["Hook & cold open (0:00)", "Why mornings matter (1:30)", ...]
      }
    ]
  }
}
```

---

### `GET /api/youtube?topic=<string>&maxResults=<number>`

Fetch real YouTube videos with statistics.

**Example:**
```
GET /api/youtube?topic=morning+routine&maxResults=12
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "dQw4w9WgXcQ",
      "title": "My 5AM Morning Routine",
      "thumbnail": "https://i.ytimg.com/...",
      "channelName": "ProductivityPro",
      "viewCount": 4200000,
      "likeCount": 180000,
      "commentCount": 5200,
      "publishedAt": "2024-03-15T10:00:00Z"
    }
  ]
}
```

---

## 🚀 Deploy to Vercel

### Option A: Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option B: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select your repository
4. Add environment variables in Vercel dashboard:
   - `OPENAI_API_KEY`
   - `YOUTUBE_API_KEY`
5. Click **Deploy**

### Environment Variables on Vercel

In your Vercel project settings → **Environment Variables**:

| Name | Value | Environments |
|---|---|---|
| `OPENAI_API_KEY` | `sk-...` | Production, Preview, Development |
| `YOUTUBE_API_KEY` | `AIza...` | Production, Preview, Development |

---

## 💡 Tech Stack Decisions

| Choice | Why |
|---|---|
| **Next.js 15 App Router** | Server components, API routes, edge-ready |
| **Zustand** | Minimal boilerplate, no Provider wrapper needed |
| **gpt-4o-mini** | 10x cheaper than gpt-4o, still high quality for creative tasks |
| **YouTube API v3** | Official, real-time data with rich stats |
| **Tailwind CSS** | Rapid styling, consistent design tokens |
| **date-fns** | Lightweight, tree-shakeable date formatting |

---

## 🔒 Security Notes

- API keys are server-side only — never exposed to the browser
- Input validation on all API routes (length limits, type checks)
- YouTube API key should be restricted to YouTube Data API in Google Console
- Rate limiting: OpenAI returns 429 errors if quota exceeded (handled gracefully)

---

## 📈 Resume Bullet Points

- Built a full-stack AI web app with Next.js 15, TypeScript, and Tailwind CSS for content creators
- Integrated OpenAI GPT-4o API to generate 10 viral titles, 5 hooks, and 3 video outlines per query
- Implemented YouTube Data API v3 with parallel fetching, statistics aggregation, and engagement scoring
- Designed responsive SaaS UI with animated loading states, inline editing, and persistent saved ideas
- Architected with Zustand for global state, custom React hooks for API orchestration, and Vercel deployment

---

## 📄 License

MIT — free to use, modify, and include in your portfolio.
