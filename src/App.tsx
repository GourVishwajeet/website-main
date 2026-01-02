
import { BrowserRouter, Route } from 'react-router-dom'
import './App.css'

function App() {
 

  return (
    <>
    <BrowserRouter>
    <Route path='/' element={<div>Home</div>}/>
    </BrowserRouter>
    </>
   
  
  )
}

export default App
