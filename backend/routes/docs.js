const express = require('express')
const router = express.Router()

router.post('/upload', async (req, res) => {
  res.json({ message: 'docs route working' })
})

module.exports = router