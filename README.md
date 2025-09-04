# co

A CLI AI tool built with Bun, TypeScript, Ink, and React that helps you with questions directly from your terminal.

## Installation

To install dependencies:

```bash
bun install
```

## Usage

To run the application:

```bash
bun start
```

### Tips

- Be specific with your coding questions
- Try asking about syntax, best practices, or debugging
- Use the suggestions panel for inspiration
- Click on history items or suggestions to reuse them

## AI Setup (OpenAI)

This app can answer your coding questions using OpenAI's API.

1. Copy env example and set your key

```bash
cp .env.example .env
```

2. Edit `.env` and set at least:

```bash
AI_API_KEY=sk-...
# Optional overrides
AI_MODEL=gpt-4o-mini
# AI_BASE_URL=https://api.openai.com/v1
```

3. Run the app. If the key is missing you will see a warning in the output:

### Available Scripts

- `bun run start` - Run the application
- `bun run dev` - Run the application in watch mode
