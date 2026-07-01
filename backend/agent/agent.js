const { ChatGoogleGenerativeAI } = require('@langchain/google-genai')
const { searchDocs } = require('../tools/searchDocs')
const { createTicket } = require('../tools/createTicket')
require('dotenv').config()

// Setup Gemini Chat Model
const model = new ChatGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
  model: 'gemini-2.5-flash',
  temperature: 0.3
})

async function runAgent(customerMessage) {
  try {
    console.log('\n🤖 Agent received:', customerMessage)
    console.log('🔍 Searching docs...')

    // Step 1 - Search docs first (RAG)
    const searchResult = await searchDocs(customerMessage)

    // Step 2 - Decision making
    if (searchResult && searchResult.found) {
      console.log('✅ Found relevant docs! Generating answer...')

      // Generate answer using Gemini + found docs
      const prompt = `
You are a helpful customer support agent for ShopEasy, an ecommerce company.

Use the following information from our documentation to answer the customer query.
Be helpful, friendly and concise.

DOCUMENTATION:
${searchResult.content}

CUSTOMER QUERY:
${customerMessage}

INSTRUCTIONS:
- Answer based on the documentation provided
- Be friendly and professional
- Keep answer concise and clear
- Mention the source document at the end
- If the documentation partially answers, answer what you can

Answer:
`
      const response = await model.invoke(prompt)

      return {
        type: 'ANSWERED',
        message: response.content,
        sources: searchResult.sources
      }

    } else {
      console.log('❌ No docs found! Creating ticket...')

      // Create ticket if no answer found
      const ticket = await createTicket(customerMessage)

      return {
        type: 'TICKET_CREATED',
        message: `I'm sorry, I couldn't find a direct answer to your query. 
I've created a support ticket for you:

🎫 Ticket ID: ${ticket.ticketId}
📊 Priority: ${ticket.priority}
📁 Category: ${ticket.category}

Our support team will contact you within 24 hours. 
Thank you for your patience!`,
        ticketId: ticket.ticketId,
        priority: ticket.priority
      }
    }

  } catch (error) {
    console.error('Agent error:', error.message)
    return {
      type: 'ERROR',
      message: 'Sorry, something went wrong. Please try again.'
    }
  }
}

module.exports = { runAgent }