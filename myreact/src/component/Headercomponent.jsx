import { Link } from "react-router-dom"
import './Headercomponent.css'


const Headercomponent=()=>{
   
    return(

       
        <>
        <div className="www ">
        <h1>this is web</h1>
        <header >
        <Link to="/" >Homepage</Link><br/>
        <Link to="/product">productpage</Link><br/>
         <Link to="/contact">Contactpage</Link>
         </header>
         </div>
        </>
    )
}
export default Headercomponent