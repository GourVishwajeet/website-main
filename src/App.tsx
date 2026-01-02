
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

function App() {
 

  return (
    <>
    <BrowserRouter>
    <Routes>
    <Route path='/home' element={<div>Home</div>}/>
    </Routes>
    </BrowserRouter>
    </>
   
  
  )
}

export default App
