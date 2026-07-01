const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();


const chatRoutes = require('./routes/chat')
const ticketRoutes = require('./routes/ticket')
const app = express();

app.use(cors());
app.use(express.json());


app.use('/api/chat', chatRoutes)
app.use('/api/tickets', ticketRoutes)

//health check

app.get('/' , (req, res) =>{
    res.json({status: 'Supportmind AI is running'});

})


//connect mongoose

mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('✅ MongoDB connected'))
.catch((err) => console.log('❌ MongoDB error:', err))

// Start server
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`)
})