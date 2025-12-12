import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-white text-gray-900 min-h-screen font-sans">
      <Header />
      <main className="container-desktop px-8 py-12">
        <Hero />
        <Features />
      </main>
      <Footer />
    </div>
  )
}
