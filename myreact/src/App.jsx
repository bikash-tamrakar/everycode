
import { Route, Routes } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Productpage from './pages/Productpage'
import Contactpage from './pages/Contactpage'

const App=()=>{
  return(

    <>
  
    <Routes>
      <Route path='/' element={<Homepage/>}/>

      <Route path='/product' element={<Productpage/>}/>

      <Route path='/contact' element={<Contactpage/>}/>
    </Routes>
    </>
  )
}
export default App