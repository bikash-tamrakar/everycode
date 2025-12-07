import Second from "./Second"
import "./Test.css"

const Test=()=>{

    const headstyle={
        color:"blue",
        padding:"10px"
    }
    return(
        <>
        
        <h1 style={{color:'red',backgroundColor:"yellow"}}>hello world</h1>
        <h3 style={headstyle}>this is blackhawk</h3>
        <div className="mybox">



        </div>
        <Second/>

        </>
    )
}
export default Test