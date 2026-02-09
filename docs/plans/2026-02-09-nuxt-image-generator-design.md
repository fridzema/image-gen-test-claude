# Nuxt 3 Image Generator PoC - Design Document

**Date:** 2026-02-09
**Status:** Approved

## Overview

A Nuxt 3 (Vue 3) proof-of-concept web app that uses OpenRouter to enhance user prompts and generate images using Gemini models. Features a clean Tailwind UI with prompt enhancement, editable prompts, aspect ratio selection, and a history of the last 5 generated images.

## Architecture & Tech Stack

**Framework & Setup:**
- Nuxt 3 with Vue 3 Composition API
- Tailwind CSS for styling (with forms plugin for better input styling)
- Pinia for state management
- OpenRouter SDK via `openai` npm package (OpenRouter is OpenAI-compatible)

**Project Structure:**
```
/
├── pages/
│   └── index.vue          # Main app page
├── components/
│   ├── PromptInput.vue    # Text input + enhance button
│   ├── PromptEditor.vue   # Editable enhanced prompt
│   ├── ImageGenerator.vue # Generate button + aspect ratio
│   ├── ImagePreview.vue   # Large image display + loading
│   └── ImageHistory.vue   # Horizontal scrolling thumbnails
├── stores/
│   └── imageStore.ts      # Pinia store for history
├── composables/
│   └── useOpenRouter.ts   # OpenRouter API calls
└── server/
    └── api/
        ├── enhance.post.ts   # Proxy for prompt enhancement
        └── generate.post.ts  # Proxy for image generation
```

**API Proxy Pattern:**
The OpenRouter API key will be stored in `NUXT_OPENROUTER_API_KEY` and accessed only in server routes, never exposed to the client. This keeps the key secure.

## UI Layout & Components

**Main Page Layout:**
The index.vue page will be a single-column layout with max-width container (max-w-4xl), centered, with padding for mobile. Clean white background with subtle shadows on cards.

**Component Breakdown:**

### 1. PromptInput.vue
- Single textarea (3 rows, auto-resize)
- Placeholder: "Enter your image idea... (e.g., 'a cat in space')"
- Primary button "Enhance Prompt" (right-aligned)
- Disabled state while enhancing
- Validation: minimum 3 characters required

### 2. PromptEditor.vue
- Only shows after enhancement
- Larger textarea (5 rows) with the enhanced prompt
- Label: "Enhanced Prompt (edit if needed)"
- Smooth slide-down animation when appearing

### 3. ImageGenerator.vue
- Aspect ratio dropdown: Square (1:1), Landscape (16:9), Portrait (9:16)
- Default: Square
- Primary button "Generate Image" (full width on mobile)
- Disabled until prompt is enhanced

### 4. ImagePreview.vue
- Large display area (aspect ratio matches selection)
- Loading state: centered spinner with "Generating..." text
- Empty state: dashed border with "Your image will appear here"
- Generated image: full-size with subtle shadow

### 5. ImageHistory.vue
- Horizontal scrolling row of thumbnails
- Shows last 5 generated images (newest first)
- Clicking a thumbnail loads its prompt and displays the image
- User can then modify and regenerate

## Data Flow & State Management

**Pinia Store (imageStore.ts):**
```typescript
interface GeneratedImage {
  id: string              // timestamp-based
  prompt: string          // final prompt used
  imageUrl: string        // base64 data URL from API
  aspectRatio: string     // '1:1', '16:9', or '9:16'
  createdAt: number       // timestamp
}

state: {
  history: GeneratedImage[]  // max 5, newest first
}

actions: {
  addImage(image)           // adds to front, removes oldest if >5
  clearHistory()
}
```

**Component State Flow:**

1. User types in PromptInput → local ref `originalPrompt`
2. Click "Enhance" → calls `/api/enhance` → stores result in `enhancedPrompt` ref
3. User edits in PromptEditor (optional) → updates `enhancedPrompt` ref
4. Select aspect ratio → local ref `aspectRatio`
5. Click "Generate" → calls `/api/generate` with `enhancedPrompt` + `aspectRatio`
6. Response → store.addImage() + display in ImagePreview
7. ImageHistory reads from store.history reactively

**History Interaction:**
Clicking a thumbnail in history will:
- Load that image's prompt into PromptEditor
- Set aspect ratio to match
- Display the image in ImagePreview
- User can then regenerate with modifications

## API Integration

**Models:**
- Prompt enhancement: `google/gemini-2.0-flash-exp:free`
- Image generation: `google/gemini-2.5-flash-preview-image:free`

**Server Route: `/api/enhance.post.ts`**
- Accepts: `{ prompt: string }`
- Calls OpenRouter with:
  - Model: `google/gemini-2.0-flash-exp:free`
  - System prompt: "You are an expert at writing image generation prompts. Transform the user's simple idea into a detailed, vivid image prompt that will produce great results. Keep it under 200 words."
  - Returns enhanced text string
- Error handling: catches and returns 500 with message

**Server Route: `/api/generate.post.ts`**
- Accepts: `{ prompt: string, aspectRatio: string }`
- Maps aspect ratio to dimensions:
  - `1:1` → 1024x1024
  - `16:9` → 1344x768
  - `9:16` → 768x1344
- Calls OpenRouter with:
  - Model: `google/gemini-2.5-flash-preview-image:free`
  - Returns base64 image data
- Error handling: catches and returns 500 with message

**Composable: `useOpenRouter.ts`**
- `enhancePrompt(prompt)` → POST to `/api/enhance`
- `generateImage(prompt, aspectRatio)` → POST to `/api/generate`
- Both return `{ data, error, loading }` reactive refs
- Client-side timeout: 60 seconds

**Environment Setup:**
`.env` file needs: `NUXT_OPENROUTER_API_KEY=sk-or-...`

## Error Handling

**User-Friendly Error Messages:**

1. **Missing API Key:**
   - Check on app mount in index.vue
   - Show alert: "OpenRouter API key not configured. Please add NUXT_OPENROUTER_API_KEY to your .env file."
   - Disable all buttons

2. **Prompt Enhancement Fails:**
   - Toast/alert: "Couldn't enhance prompt. Please try again or write your own detailed prompt."
   - Allow user to proceed with original prompt (enable ImageGenerator anyway)

3. **Image Generation Fails:**
   - Toast/alert: "Image generation failed: [error message]. Please try again."
   - Keep previous image visible if one exists
   - Don't add failed attempt to history

4. **Network Timeout:**
   - After 60 seconds: "Request timed out. The server might be busy. Please try again."

5. **Rate Limiting:**
   - If 429 error: "Rate limit reached. Please wait a moment and try again."

**Error UI:**
- Use lightweight toast notifications (top-right corner)
- Auto-dismiss after 5 seconds
- Red background for errors, blue for info

**Validation:**
- Require at least 3 characters in original prompt
- Show inline validation message if too short
- Disable enhance button when invalid

## Implementation Notes

- Pinia store keeps history in memory only (resets on page refresh)
- API key stored in environment variable for security
- All API calls proxied through Nuxt server routes
- Responsive design: single column on mobile, optimized for desktop
- Minimal dependencies: Nuxt 3, Tailwind, Pinia, OpenAI SDK

## Future Enhancements (Out of Scope for PoC)

- Persist history to localStorage
- Download generated images
- Share generated images
- Model selection dropdown
- Advanced generation parameters (seed, guidance scale)
- User accounts and cloud storage
