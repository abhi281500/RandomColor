import React from 'react'

import './App.css'

function App() {
  


  function generateRandomColor() {
    const randomcolor = Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = "#" + randomcolor;
  }

  function generateRandomRgbColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    const rgbColor = `rgb(${r}, ${g}, ${b})`;
    document.body.style.backgroundColor = rgbColor; 
  }

  function generateHexColor() {
    const randomcolor = Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = "#" + randomcolor;

  }
  

  return (
    <>
        <h2>Random color Generator</h2>
        <button onClick={() => generateHexColor()}>HEX color Generator</button>
        <button onClick={() => generateRandomRgbColor()} >RGB color Generator</button>
        <button onClick={() => {generateRandomColor()}}>Random color Generator</button>
    </>
  )
}

export default App
