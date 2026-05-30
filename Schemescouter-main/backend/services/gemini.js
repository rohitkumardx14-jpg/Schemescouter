async function getAiRecommendation({ user, schemes }) {
  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey) {
    return 'AI recommendation is not available because GEMINI_API_KEY is not set.'
  }

  const { GoogleGenerativeAI } = require('@google/generative-ai')
  const genAI = new GoogleGenerativeAI(apiKey)
  const preferredModel =
    process.env.GEMINI_MODEL && String(process.env.GEMINI_MODEL).trim()
      ? String(process.env.GEMINI_MODEL).trim()
      : null

  // Some accounts / API versions don’t expose the same model IDs.
  // Try a small fallback set to keep the app working.
  const modelCandidates = [
    preferredModel,
    'gemini-2.0-flash',
    'gemini-2.0-flash-lite',
    'gemini-1.5-flash-latest',
    'gemini-1.5-flash',
  ].filter(Boolean)

  const prompt = [
    'You are an expert eligibility assistant for Indian government benefit schemes.',
    'Given a user profile and a list of already-filtered matching schemes, do the following:',
    '1) Suggest the best schemes (pick up to 3 from the list).',
    '2) Explain why the user is eligible in simple, easy-to-understand language.',
    '3) Mention any key eligibility constraint from each chosen scheme (e.g., income limit).',
    '',
    'User profile (may include missing fields):',
    JSON.stringify(user ?? {}, null, 2),
    '',
    'Matching schemes (may be empty):',
    JSON.stringify(
      Array.isArray(schemes)
        ? schemes.map((s) => ({
            name: s?.name,
            benefits: s?.benefits,
            eligibility: s?.eligibility,
            link: s?.link,
          }))
        : [],
      null,
      2
    ),
    '',
    'Return ONLY a short recommendation paragraph as plain text (no JSON, no markdown).',
  ].join('\n')

  let lastErr = null
  for (const modelName of modelCandidates) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName })
      const result = await model.generateContent(prompt)
      const text = result?.response?.text?.() ?? ''
      const cleaned = text.trim()
      if (cleaned) return cleaned
    } catch (err) {
      lastErr = err
      const msg = String(err?.message || '')
      // If this is a "model not found" or "quota/rate limit" style error, try the next candidate.
      if (
        msg.includes('not found') || 
        msg.includes('404') || 
        msg.includes('429') || 
        msg.includes('quota') || 
        msg.includes('Too Many Requests')
      ) {
        continue
      }
      
      // For auth errors (403, invalid key), switching models won't help so we break.
      break
    }
  }

  return (
    lastErr?.message ||
    'AI recommendation is currently unavailable. Please try again later.'
  )
}

module.exports = { getAiRecommendation }

