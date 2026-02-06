// import { useState } from 'react'
import './styles/App.css'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import AboutMePage from './pages/AboutMePage'
import PortfolioPage from './pages/PortfolioPage'

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<AboutMePage />} />
        <Route path="/about-me" element={<AboutMePage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
      </Routes>
    </MainLayout>
  );
}
