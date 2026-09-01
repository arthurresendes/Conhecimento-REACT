import Contador from "./pages/Contador"
import Mensagem from "./pages/Mensagem"
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Contador />} />
          <Route path='/mensagem' element={<Mensagem />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
