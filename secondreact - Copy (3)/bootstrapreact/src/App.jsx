import { Route, Routes } from "react-router-dom"
import Homepage from "./pages/Homepage"
import "./App.css"
import Signinpage from "./pages/Signinpage"
import SignupPage from "./pages/Signuppage"
import CartPage from "./pages/Cartpage"
import Dealspage from "./pages/Dealspage"





const App=()=>{

  return(
    <>
   <Routes>
    <Route path="/" element={<Homepage/>}/>
    <Route path="/signin" element={<Signinpage/>}/>
<Route path="/signup" element={<SignupPage/>}/>

<Route path="/cart" element={<CartPage/>}/>

<Route path="/deals" element={<Dealspage/>}/>
   </Routes>

    </>
  )
  
}
export default App