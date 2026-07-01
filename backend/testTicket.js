require('dotenv').config()
const mongoose = require('mongoose')
const { createTicket } = require('./tools/createTicket')

async function test() {
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('✅ MongoDB connected')

  const result = await createTicket('My account was hacked please help urgently')
  console.log('Result:', result)

  await mongoose.disconnect()
}

test()