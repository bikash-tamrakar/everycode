import { useState } from "react"
import Todocomponent from "./component/Todocomponent"
import './index.css'


const App=()=>{


  // to make state variable use this
const [value,setValue]=useState(20)
const increase=()=>{

 setValue(value+1)


}

const decrease=()=>{
  setValue(value-1)
}
  return(

    <>
    <h1 className="www">the number is {value}</h1>

    <button onClick={increase} className="increase">Add</button>
    <button onClick={decrease} className="decrease">decrease</button>
    <Todocomponent/>
    
    </>
  )
}

export default App