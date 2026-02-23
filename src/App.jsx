import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from "./component/Card";
import Service from './component/Service';
import Appointment from './component/Appointment';

function App() {
  const [count, setCount] = useState(0)


  return (
    <>
       <Appointment/> 
      {/* <Service/>  */}
    </>
  )
}

export default App
