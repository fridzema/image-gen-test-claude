import OpenAI from 'openai'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const { prompt } = await readBody(event)

  if (!config.openrouterApiKey) {
    throw createError({
      statusCode: 500,
      message: 'OpenRouter API key not configured',
    })
  }

  if (!prompt || prompt.trim().length < 3) {
    throw createError({
      statusCode: 400,
      message: 'Prompt must be at least 3 characters',
    })
  }

  try {
    const openai = new OpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: config.openrouterApiKey,
    })

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-exp:free',
      messages: [
        {
          role: 'system',
          content: 'You are an expert at writing image generation prompts. Transform the user\'s simple idea into a detailed, vivid image prompt that will produce great results. Keep it under 200 words.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
    })

    const enhancedPrompt = completion.choices[0]?.message?.content || prompt

    return {
      enhancedPrompt,
    }
  } catch (error: any) {
    console.error('OpenRouter API error:', error)
    throw createError({
      statusCode: error.status || 500,
      message: error.message || 'Failed to enhance prompt',
    })
  }
})
