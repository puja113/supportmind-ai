require('dotenv').config()
const { searchDocs } = require('./tools/searchDocs')

async function test() {
  console.log('🔍 Testing search...\n')

  // Pass the query as a string directly
  const query = 'I want to return my order'
  console.log('Query:', query)

  const result = await searchDocs(query)

  if (result) {
    console.log('✅ Found relevant docs!')
    console.log('Sources:', result.sources)
    console.log('\nContent:', result.content)
  } else {
    console.log('❌ No results found')
  }
}

test()