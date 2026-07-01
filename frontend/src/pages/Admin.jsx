import React from 'react'

import { useState , useEffect } from 'react';
import axios from 'axios';


const Admin = () => {
  
  const [tickets , setTicket] = useState([]);
  const [loading , setLoading] = useState(true);

  useEffect(()=>{
    fetchTicket();
  },[])

  const fetchTicket = async() =>{
    setLoading(true);

    try{

      const res = await axios.get('http://localhost:5000/api/tickets')
      setTicket(res.data);
     

    }catch(error){
        console.error('Error fetching tickets:', error)
    }
    setLoading(false)
  }

  const priorityStyle =(priority) =>{
    if(priority === 'HIGH') return 'bg-red-100 text-red-700'
    if(priority === 'MEDIUM') return 'bg-yellow-100 text-yellow-700'
    return 'bg-green-100 text-green-700'
  }
  return (
    <div className='max-w-4xl mx-auto p-6 min-h-screen'>
      {/* Header */}

      <div className='flex justify-between items-center bg-white px-6 py-5 rounded-xl shadow-sm mb-6'>
        <div>
          <h1 className="text-xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">SupportMind AI — Ticket Management</p>
        </div>
         <a href="/" className="text-indigo-600 text-sm font-medium">← Back to Chat</a>
      </div>

      {/* stats */}

      <div className=' grid grid-cols-4 gap-4 mb-6'>
        <div className="bg-white p-5 rounded-xl shadow-sm text-center">
          <h3 className="text-2xl font-bold text-indigo-600">
            {tickets.length}
          </h3>
          <p className="text-xs text-gray-500 mt-1">Total Tickets</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm text-center">
          <h3 className="text-2xl font-bold text-red-600">
            {tickets.filter(t =>t.priority === 'HIGH').length}
          </h3>
          <p className="text-xs text-gray-500 mt-1">High Priority</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm text-center">
          <h3 className="text-2xl font-bold text-yellow-600">
            {tickets.filter(t => t.priority === 'MEDIUM').length}
          </h3>
          <p className="text-xs text-gray-500 mt-1">Medium Priority</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm text-center">
          <h3 className="text-2xl font-bold text-green-600">
            {tickets.filter(t => t.status === 'OPEN').length}
          </h3>
          <p className="text-xs text-gray-500 mt-1">Open Tickets</p>
        </div>

      </div>

       {/* Tickets list */}

       <div className="bg-white rounded-xl shadow-sm p-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-base font-semibold text-gray-800">All Tickets</h2>
          <button
            onClick={fetchTicket}
            className="bg-gray-100 text-sm px-3 py-1.5 rounded-lg"
          >
            🔄 Refresh
          </button>
        </div>

         {loading ? (
          <p className="text-center text-gray-500 py-6">Loading...</p>
        ) : tickets.length === 0 ? (
          <p className="text-center text-gray-500 py-6">No tickets yet!</p>
        ) : (
          tickets.map(ticket => (
            <div key={ticket._id} className="border border-gray-200 rounded-lg p-4 mb-3">
              <div className="flex flex-wrap gap-2 items-center mb-2">
                <span className="font-semibold text-sm text-gray-800">🎫 {ticket.ticketId}</span>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${priorityStyle(ticket.priority)}`}>
                  {ticket.priority}
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700">
                  {ticket.category}
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700">
                  {ticket.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{ticket.customerMessage}</p>
              <p className="text-xs text-gray-400">
                🕐 {new Date(ticket.createdAt).toLocaleString()}
              </p>
            </div>
          ))
        )}
       </div>
    </div>
  )
}

export default Admin