
import { useState } from "react"
import Todocomponent from "./assets/component/Todocomponent"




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
    <h1>the number is {value}</h1>

    <button onClick={increase}>Add</button>
    <button onClick={decrease}>decrease</button>
    <Todocomponent/>
    </>
  )
}

export default App