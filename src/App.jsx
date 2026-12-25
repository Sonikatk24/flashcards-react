import { useState } from 'react'
import { next } from './logic.js'

export default function App() {
  const C=[['DOM','Document Object Model'],['API','Application Programming Interface'],['JSX','JavaScript syntax extension']];
  const [i,sI]=useState(0),[f,sF]=useState(false);
  return <><h2>{C[i][f?1:0]}</h2><button onClick={()=>sF(!f)}>Flip</button><button onClick={()=>{sI(next(i,3));sF(false)}}>Next</button><p>Card {i+1} of 3</p></>
}
