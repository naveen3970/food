
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import './App.scss'
import Homepage from './pages/home'
import MenuPage from './pages/MenuPage'
import Navbar from './component/layout/Navbar'
import FoodDetailsPage from './pages/FoodDetailsPage'
import Reservation from './pages/ReservationPage'

function App() {

  return (
    <>

      <BrowserRouter>
        <Routes>

          <Route path='/' element={

            <Homepage />
          }>
          </Route>
          <Route path="menu" element={<MenuPage />} />
          <Route path="reserve" element={<Reservation />} />
          <Route
          path="/menu/:name"
          element={
            
              <FoodDetailsPage />
         
          }
        />




        </Routes>


      </BrowserRouter>

    </>
  )
}

export default App
