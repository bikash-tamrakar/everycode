import { Link } from "react-router-dom"


const Headercomponent=()=>{
    return(
        <>
         <header>
<h1>my website</h1>
<Link to="/">Home</Link><br/>
<Link to="/products">products</Link><br/>
<Link to="/contact">contact</Link>
        </header>
        </>
    )
}

export default Headercomponent