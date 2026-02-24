import { useState } from 'react'
import './App.css'
// import Service from './component/Service';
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
