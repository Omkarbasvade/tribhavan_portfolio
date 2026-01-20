import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  

  return (
    <>
     <Header/>
     <Home/>
     <About/>
     <Projects/>
     <Skills/>
     <Contact/>
     <Footer/>
    </>
  )
}

export default App
