import { useState } from "react"




const Todocomponent=()=>{
const [todo,setTodo]=useState("")

// const valuetodo=todo.value
const [alltodo,setAlltodo]=useState([])


const setdata=(e)=>{
    setTodo(e.target.value)
   console.log(todo)
}



const addtask=()=>{


  if(todo.trim()==""){
    return
  }
  

  // ...-> spread operator
setAlltodo([...alltodo,todo])
setTodo("")

}




console.log(alltodo)

const deletetask=(index)=>{

  setAlltodo(alltodo.filter((t,i)=>i !==index))

}
    return(

        <>

        <h1>todo list</h1>
        <input type="text"  value={todo} onChange={setdata}/>
        <button onClick={addtask}>add</button>
         {/* <button >delete</button> */}
{
  alltodo && alltodo.length>0 &&
  alltodo.map((t,i)=>(
  <li key={i}>  
    {t}
    <button onClick={()=>deletetask(i)}>delete</button>
  </li>))



}

{
  
}


         
        </>
    )
}

export default Todocomponent