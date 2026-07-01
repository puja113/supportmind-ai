const fs = require('fs')
const path = require('path')
const { GoogleGenerativeAIEmbeddings } = require('@langchain/google-genai')
const { PineconeStore } = require('@langchain/pinecone')
const { Pinecone } = require('@pinecone-database/pinecone')
const { RecursiveCharacterTextSplitter } = require('@langchain/textsplitters')
require('dotenv').config()

// Step 1 - Connect to Pinecone
const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY
})

// Step 2 - Setup Gemini Embeddings
const embeddings = new GoogleGenerativeAIEmbeddings({
  apiKey: process.env.GEMINI_API_KEY,
  model: 'models/gemini-embedding-001'
})

// Step 3 - Main function to ingest docs
async function ingestDocs() {
  try {
    console.log('📄 Starting document ingestion...')

    // Get all .txt files from docs folder
    const docsPath = path.join(__dirname, '../docs')
    const files = fs.readdirSync(docsPath).filter(f => f.endsWith('.txt'))

    console.log(`Found ${files.length} documents:`, files)

    let allDocs = []

    // Read each file
    for (const file of files) {
      const filePath = path.join(docsPath, file)
      const content = fs.readFileSync(filePath, 'utf-8')

      allDocs.push({
        pageContent: content,
        metadata: {
          source: file,
          filename: file
        }
      })

      console.log(`✅ Read: ${file}`)
    }

    // Step 4 - Split into chunks
    console.log('\n✂️  Splitting into chunks...')
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 500,
      chunkOverlap: 50
    })

    const chunks = await splitter.splitDocuments(allDocs)
    console.log(`✅ Created ${chunks.length} chunks`)

    // Step 5 - Store in Pinecone
    console.log('\n📤 Uploading to Pinecone...')
    const index = pinecone.index(process.env.PINECONE_INDEX)

    await PineconeStore.fromDocuments(chunks, embeddings, {
      pineconeIndex: index,
    })

    console.log('✅ All documents uploaded to Pinecone!')
    console.log('🎉 Ingestion complete!')

  } catch (error) {
    console.error('❌ Error:', error.message)
  }
}

// Run it
ingestDocs()