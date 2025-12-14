import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header';
import Homepage from './pages/Homepage';
import CoinPage from './pages/CoinPage';
import Mainlayout from './layout/MainLayout';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<Mainlayout />} >

          <Route path='/' element={<Homepage />} />
          <Route path='/coins/:id' element={<CoinPage />} />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
