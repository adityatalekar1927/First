import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Example from './components/Stringhooks'
import Number from './components/Numberhooks'
import Bool from './components/Booleanhooks'
import Pro from './components/paper'
import BgColorChange from './components/BackgroundChange'
import Change from './components/Change'
import ColorChange from './components/TextColorChange'
import NumberCheck from './components/Logical'

function App() {
 

  return (
    <>
     <Number />
    <Example />
    <Bool />
    <Pro name="Aditya" />
    <BgColorChange />
    <Change />
    <ColorChange />
    <NumberCheck />
    </>
  )
}

export default App
