const { GoogleGenerativeAIEmbeddings } = require('@langchain/google-genai');
const { PineconeStore } = require('@langchain/pinecone');
const { Pinecone } = require('@pinecone-database/pinecone');
require('dotenv').config();

const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY
})

//Sets up Gemini AI to convert text → numbers
const embeddings = new GoogleGenerativeAIEmbeddings({
    apiKey: process.env.GEMINI_API_KEY,
    model: 'models/gemini-embedding-001'
})

async function searchDocs(userQuery) {
  try {
    const index = pinecone.index(process.env.PINECONE_INDEX)

    const vectorStore = await PineconeStore.fromExistingIndex(embeddings, {
      pineconeIndex: index
    })

    // Search for similar documents
    const resultsWithScore = await vectorStore.similaritySearchWithScore(userQuery, 3);

    const SIMILARITY_THRESHOLD = 0.55;

    const relevantResult =  resultsWithScore.filter(([doc, score]) => score >= SIMILARITY_THRESHOLD).map(([doc , score]) => doc)
    
    console.log('Scores:', resultsWithScore.map(([doc, score]) => score))

    if (relevantResult.length === 0) {
      return null
    }

    // Combine results into one text
    const combinedText = relevantResult
      .map(r => `Source: ${r.metadata.source}\n${r.pageContent}`)
      .join('\n\n')

    return {
      found: true,
      content: combinedText,
      sources: relevantResult.map(r => r.metadata.source)
    }

  } catch (error) {
    console.error('Search error:', error.message)
    return null
  }
}

module.exports = { searchDocs }