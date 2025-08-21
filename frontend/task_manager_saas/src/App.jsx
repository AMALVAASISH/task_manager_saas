import './App.css'
import { Signin } from './pages/Signin'
import { TitlePage } from './components/TitlePage'
import { Route, Routes} from 'react-router-dom'
import { Register } from './pages/Register'
import { BrowserRouter } from 'react-router-dom'
import { DashBoard } from './pages/DashBoard'

function App() {

  return (
    <>
      <div className='bg-gradient-to-r from-blue-500 to-purple-600 w-full h-screen'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element= {<TitlePage/>}></Route>
          <Route path='/signin' element={<Signin/>}></Route>
          <Route path='/register' element={<Register/>}></Route>
          <Route path='/dashboard' element={<DashBoard/>}></Route>
        </Routes>
      </BrowserRouter>
      </div>
    </>
  )
}

export default App
