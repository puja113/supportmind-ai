require('dotenv').config()
const mongoose = require('mongoose')
const { runAgent } = require('./agent/agent')

async function test() {
  await mongoose.connect(process.env.MONGODB_URI)

  console.log('=== TEST 1: Question in docs ===')
  const result1 = await runAgent('How do I get a refund?')
  console.log('Type:', result1.type)
  console.log('Answer:', result1.message)

  console.log('\n=== TEST 2: Question NOT in docs ===')
  const result2 = await runAgent('My account was hacked')
  console.log('Type:', result2.type)
  console.log('Answer:', result2.message)

  await mongoose.disconnect()
}

test()