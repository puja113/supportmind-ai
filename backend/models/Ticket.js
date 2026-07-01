const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    ticketId: {
        type: String,
        unique:true,
        required: true
    },
    customerMessage: {
        type: String,
        required: true
    },
    priority: {
        type: String,
        enum: ['HIGH' ,'MEDIUM', 'LOW'],
        default: 'MEDIUM'

    },
    status: {
        type: String,
        enum: ['OPEN', 'IN_PROGRESS', 'RESOLVED'],
        default: 'OPEN'
    },
    category: {
       type: String,
       default: 'GENERAL'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
})

 module.exports = mongoose.model('Ticket',ticketSchema);