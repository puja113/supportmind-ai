const mongoose = require('mongoose');
const {v4: uuidv4}  = require('uuid');
const Ticket = require('../models/Ticket');
require('dotenv').config();

function detectPriority(message){
    const msg = message.toLowerCase()

    if(msg.includes('refund') || msg.includes('payment') || msg.includes('fraud') || msg.includes('hacked') || msg.includes('stolen')){
        return 'HIGH';
    }
     if (msg.includes('delivery') || msg.includes('late') || msg.includes('delay') || msg.includes('cancel')) {
        return 'MEDIUM'
    }
    return 'LOW'
}

function detectCategory(message) {
  const msg = message.toLowerCase()

  if (msg.includes('refund') || msg.includes('return')) return 'REFUND'
  if (msg.includes('payment') || msg.includes('money')) return 'PAYMENT'
  if (msg.includes('delivery') || msg.includes('shipping')) return 'DELIVERY'
  if (msg.includes('cancel')) return 'CANCELLATION'
  if (msg.includes('account') || msg.includes('login')) return 'ACCOUNT'
  return 'GENERAL'
}

async function createTicket(customerMessage) {
  try {
    // Connect mongoose if not connected
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGODB_URI)
    }

    const ticketId = 'TK' + uuidv4().slice(0, 6).toUpperCase()
    const priority = detectPriority(customerMessage)
    const category = detectCategory(customerMessage)

    const ticket = new Ticket({
      ticketId,
      customerMessage,
      priority,
      category,
      status: 'OPEN'
    })

    await ticket.save()

    console.log(`✅ Ticket created: ${ticketId}`)

    return {
      success: true,
      ticketId,
      priority,
      category,
      message: `Ticket ${ticketId} created successfully`
    }

  } catch (error) {
    console.error('Ticket creation error:', error.message)
    return {
      success: false,
      message: 'Failed to create ticket'
    }
  }
}

module.exports = {createTicket}

