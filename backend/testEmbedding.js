require('dotenv').config()
const { GoogleGenerativeAIEmbeddings } = require('@langchain/google-genai')

async function test() {
  try {
    console.log('Testing Gemini connection...')
    console.log('API Key:', process.env.GEMINI_API_KEY ? '✅ Found' : '❌ Missing')

    const embeddings = new GoogleGenerativeAIEmbeddings({
      apiKey: process.env.GEMINI_API_KEY,
      model: 'text-embedding-004'
    })

    const result = await embeddings.embedQuery('test sentence')
    console.log('✅ Embedding works!')
    console.log('Dimensions:', result.length)

  } catch (error) {
    console.error('❌ Error:', error.message)
  }
}

test()