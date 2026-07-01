const express = require('express');
const router = express.Router();
const {runAgent}  = require('../agent/agent')
const Conversation = require('../models/Conversation');



router.post('/' , async(req , res) =>{
    try{
        const { message } = req.body;

        if(!message || message.trim() === ''){
            return res.status(400).json({
                error: 'Message is required'
            })
        }

        if(!sessionId || sessionId.trim() === ''){
            return res.status(400).json({
                error: 'Session ID is required'
            })
        }
        console.log('message recieved' , message ,'| SessionId' , sessionId)

        const result =  await runAgent(message);
        res.json({
            success : true,
            type: result.type,
            message : result.message,
            sources: result.sources ||  [],
            ticketId : result.ticketId || null,
            priority: result.priority || null

        })

        // Save to DB in BACKGROUND (user doesn't wait for this)
        saveConversation(sessionId, message, result)


        
    }catch(error){
        console.error('Chat route error:', error.message)
        res.status(500).json({
          error: 'Something went wrong'
        })
    }
})


async function saveConversation(sessionId , userMessage, agentResponse){
    try{
        let conversation = await Conversation.findOne({sessionId});
        if(!conversation){
            conversation = new Conversation({sessionId, messages: []});
        }

        conversation.messages.push({
            role: 'user',
            text : userMessage
        });

        conversation.messages.push({
            role: 'bot',
            text: agentResponse.message,
            source: agentResponse.sources || [],
            ticketId: agentResponse.ticketId || null,
            priority: agentResponse.priority || null
        })

        conversation.updatedAt = new Date();
        await conversation.save();

        console.log('💾 Conversation saved for session:', sessionId)

    }catch(error){
       console.error('Failed to save conversation:', err.message)
    }
}

module.exports = router