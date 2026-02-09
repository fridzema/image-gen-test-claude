# Nuxt 3 AI Image Generator

A proof-of-concept web application that uses OpenRouter to enhance prompts and generate images using Google's Gemini models.

## Features

- ✨ **Prompt Enhancement** - Transform simple ideas into detailed image prompts using Gemini 2.0 Flash
- 🎨 **Image Generation** - Generate images using Gemini 2.5 Flash Image
- 📐 **Aspect Ratio Selection** - Square (1:1), Landscape (16:9), or Portrait (9:16)
- ✏️ **Editable Prompts** - Tweak enhanced prompts before generation
- 📚 **History** - View and reuse your last 5 generated images
- 🎯 **Clean UI** - Modern, responsive design with Tailwind CSS

## Prerequisites

- Node.js 18+ or 20+
- An OpenRouter API key ([get one here](https://openrouter.ai/keys))

## Setup

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment variables**

Copy the example env file and add your OpenRouter API key:

```bash
cp .env.example .env
```

Edit `.env` and add your key:

```
NUXT_OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxxxxxxx
```

3. **Run the development server**

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Usage

1. **Enter an idea** - Type a simple description in the input field (e.g., "a cat in space")
2. **Enhance** - Click "Enhance Prompt" to transform it into a detailed image prompt
3. **Edit (optional)** - Tweak the enhanced prompt if needed
4. **Select aspect ratio** - Choose Square, Landscape, or Portrait
5. **Generate** - Click "Generate Image" and wait for your image
6. **History** - Click any thumbnail to reload that prompt and regenerate

## Tech Stack

- **Nuxt 3** - Vue.js framework with SSR
- **Vue 3** - Composition API
- **Tailwind CSS** - Utility-first styling
- **Pinia** - State management
- **OpenRouter** - AI model API gateway
- **Gemini Models** - Google's AI models for prompt enhancement and image generation

## Project Structure

```
├── components/
│   ├── PromptInput.vue      # Initial prompt input
│   ├── PromptEditor.vue     # Enhanced prompt editor
│   ├── ImageGenerator.vue   # Generation controls
│   ├── ImagePreview.vue     # Image display
│   └── ImageHistory.vue     # Thumbnail history
├── composables/
│   └── useOpenRouter.ts     # API integration
├── pages/
│   └── index.vue            # Main page
├── server/api/
│   ├── enhance.post.ts      # Prompt enhancement endpoint
│   └── generate.post.ts     # Image generation endpoint
└── stores/
    └── imageStore.ts        # Pinia store for history
```

## API Endpoints

### POST `/api/enhance`

Enhances a simple prompt into a detailed image generation prompt.

**Request:**
```json
{
  "prompt": "a cat in space"
}
```

**Response:**
```json
{
  "enhancedPrompt": "A majestic orange tabby cat floating gracefully..."
}
```

### POST `/api/generate`

Generates an image from a prompt.

**Request:**
```json
{
  "prompt": "detailed prompt here",
  "aspectRatio": "1:1"
}
```

**Response:**
```json
{
  "imageUrl": "data:image/png;base64,..."
}
```

## Notes

- Image history is stored in memory only (resets on page refresh)
- Images are returned as base64 data URLs
- Free tier models are used for cost efficiency
- API key is only accessible on the server (never exposed to client)

## License

MIT
