import { Route, Routes } from "react-router-dom"
import Homepage from "./pages/Homepage"
import Productlistpage from "./pages/Productlistpage"
import Contactpage from "./pages/Contactpage"




const App=()=>{



 
 
  return (
    <>
<Routes>
  <Route path="/" element={<Homepage/>} />
   <Route path="/products" element={<Productlistpage/>} />
   <Route path="/contact" element={<Contactpage/>}/>
</Routes>
    </>
  )
}
export default App