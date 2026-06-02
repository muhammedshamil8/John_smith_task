import { useState } from 'react'
import {  BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CreateEventPage from './pages/Event/Create'
import EventDetailsPage from './pages/Event/EventDetails'
import RegisterToEventPage from './pages/Event/Register'


function App() {

  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/create-event' element={<CreateEventPage />} />
        <Route path='/event-details' element={<EventDetailsPage />} />
        <Route path='/register-to-event' element={<RegisterToEventPage />} />
      </Routes>
    </Router>
      
    </>
  )
}

export default App
