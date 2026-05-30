const axios = require('axios')

/**
 * Get AI recommendation using OpenRouter free tier API.
 * @param {Object} userData
 * @param {Array} schemes
 * @returns {Promise<string>}
 */
async function getAIRecommendation({ user, schemes }) {
  const apiKey = process.env.OPENROUTER_API_KEY

  if (!apiKey || apiKey === 'your_key_here') {
    return 'Showing best schemes based on your eligibility'
  }

  try {
    // Keep response short and map objects
    const mappedSchemes = Array.isArray(schemes)
      ? schemes.map((s) => ({
          name: s?.name,
          benefits: s?.benefits,
          eligibility: s?.eligibility,
        }))
      : []

    const promptText = `
User: ${JSON.stringify(user ?? {})}
Schemes: ${JSON.stringify(mappedSchemes)}

Based on the User data and the Schemes provided above, follow these strict rules:
1. Output only 3-5 best schemes.
2. Explain the reason for eligibility in simple English.
3. Your total response must be a maximum of 5 lines.
4. Do NOT include any unnecessary text, greetings, or filler words.
5. Format the response cleanly.
`

    // eslint-disable-next-line no-console
    console.log('[AI Service] Fetching recommendation from OpenRouter...')
    
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'mistralai/mistral-7b-instruct',
        messages: [
          {
            role: 'user',
            content: promptText.trim(),
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:5000', // Required by OpenRouter generally
          'X-Title': 'SchemeScout', // Optional OpenRouter identifier
        },
        timeout: 10000, // Important so it doesn't hang the request forever
      }
    )

    const message = response?.data?.choices?.[0]?.message?.content
    
    // eslint-disable-next-line no-console
    console.log('[AI Service] Recommendation successfully received.')

    if (message && message.trim()) {
      return message.trim()
    }

    return 'Showing best schemes based on your eligibility'
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('[AI Service Error]:', error?.response?.data || error?.message)
    return 'Showing best schemes based on your eligibility'
  }
}

module.exports = { getAIRecommendation }
