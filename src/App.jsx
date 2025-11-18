
//CSS
import 'bootstrap/dist/css/bootstrap.min.css'
//pages
import RegisterPage from './pages/Register'
import LoginPage from './pages/Login'

import NavBar from './Components/NavBar'

import { Routes,Route } from 'react-router-dom'

import ListingPage from './pages/List'
import HomePage from './pages/Home'


import './App.css'
import Details from './pages/Details'
import ViewOrder from './pages/ViewOrder'

function App() {
 

  return (
    <>
     <NavBar></NavBar>
     <Routes>
        <Route path ='/' element={<HomePage/>}/>

        

        <Route path='/register' element={<RegisterPage/>}/>

        <Route path='/login' element={<LoginPage/>}/>

        <Route path='/listings' element={<ListingPage/>}/>
        <Route path='/book/view/:bookid' element={<Details/>}/>
        <Route path='/orders' element={<ViewOrder/>}/>

        


     </Routes>
      
    </>
  )
}

export default App
