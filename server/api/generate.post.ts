import OpenAI from 'openai'

const ASPECT_RATIO_DIMENSIONS: Record<string, string> = {
  '1:1': '1024x1024',
  '16:9': '1344x768',
  '9:16': '768x1344',
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const { prompt, aspectRatio } = await readBody(event)

  if (!config.openrouterApiKey) {
    throw createError({
      statusCode: 500,
      message: 'OpenRouter API key not configured',
    })
  }

  if (!prompt || prompt.trim().length === 0) {
    throw createError({
      statusCode: 400,
      message: 'Prompt is required',
    })
  }

  const size = ASPECT_RATIO_DIMENSIONS[aspectRatio] || '1024x1024'

  try {
    const openai = new OpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: config.openrouterApiKey,
    })

    const response = await openai.images.generate({
      model: 'google/gemini-2.5-flash-preview-image:free',
      prompt,
      n: 1,
      size: size as any,
      response_format: 'b64_json',
    })

    const imageData = response.data[0]?.b64_json

    if (!imageData) {
      throw new Error('No image data returned from API')
    }

    // Convert base64 to data URL
    const imageUrl = `data:image/png;base64,${imageData}`

    return {
      imageUrl,
    }
  } catch (error: any) {
    console.error('OpenRouter API error:', error)

    // Handle rate limiting specifically
    if (error.status === 429) {
      throw createError({
        statusCode: 429,
        message: 'Rate limit reached. Please wait a moment and try again.',
      })
    }

    throw createError({
      statusCode: error.status || 500,
      message: error.message || 'Failed to generate image',
    })
  }
})
