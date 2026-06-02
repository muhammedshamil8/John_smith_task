import { useState } from 'react'
import {  useNavigate } from "react-router-dom"


const Home = () => {
    const navigate = useNavigate()
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-3xl font-bold mb-4">Event Registration App</h1>
            <div className="flex mt-4 space-x-4">
              
            <button onClick={() => navigate('/create-event')} className="bg-blue-500 text-white p-2 rounded">
                Create Event
            </button>
            <button onClick={() => navigate('/event-details')} className="bg-green-500 text-white p-2 rounded ml-2">
                Event Details
            </button>
            <button onClick={() => navigate('/register-to-event')} className="bg-purple-500 text-white p-2 rounded ml-2">
                Register To Event
            </button>
        </div>
        </div>
    )
}

export default Home