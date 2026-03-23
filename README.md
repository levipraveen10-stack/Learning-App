# Engineering Study App

A study app for engineering students with YouTube videos, AI assistant, and auth.

## Setup

1. Copy `.env.example` to `.env`
2. (Optional) Add `OPENAI_API_KEY` for real AI chat – get one at [platform.openai.com/api-keys](https://platform.openai.com/api-keys)

```bash
npm install
npm run dev
```

This starts both the frontend (Vite) and the AI backend server.

## Features

- **Login / Sign-up** – Demo auth (any email/password)
- **Video Library** – Curated YouTube videos by subject
- **AI Assistant** – Real ChatGPT-style responses when `OPENAI_API_KEY` is set; demo mode otherwise
