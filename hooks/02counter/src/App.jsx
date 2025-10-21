import { useState } from 'react'

import './App.css'

function App() {

  let [Counter ,setCounter] =useState(5)
//let counter =15;
 const addValue= ()=>{
 // Counter =Counter+1;
 setCounter(Counter+1);
  
 }
 let RemoveValue =()=>{
  setCounter(Counter-1);
 }

  return (
      <>
      <h1>Ghanshyam mishra</h1>
      <h2>Counter value:{Counter}</h2>
      <button onClick={addValue}>Plus</button>
      <br />
      <button onClick={RemoveValue}>Minus</button>
      </>
  )
}

export default App
