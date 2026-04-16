import React from 'react'
import { Routes, Route } from 'react-router-dom'

// pages 
import Home from '../Pages/Home'
import Quiz from '../Pages/Quiz' // Assure-toi que le chemin est correct

function RouterApp() {
  return (
    <Routes>
      {/* Page d'accueil */}
      <Route path='/' element={<Home />} />
      
      {/* Page du Quiz avec paramètre dynamique pour le niveau */}
      <Route path='/quiz/:level' element={<Quiz />} />
      
      {/* Optionnel : Une page 404 si tu veux faire propre */}
      <Route path='*' element={<div className="text-white text-center mt-20">404 - Page non trouvée</div>} />
    </Routes>
  )
}

export default RouterApp