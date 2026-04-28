import { Navigate, useNavigate } from "react-router-dom"
import SearchBar from "../component/common/SearchBar"
import Navbar from "../component/layout/Navbar"
import CategoryFliter from "../component/menu/CategoryFilter"
import { useState,useEffect } from "react"
import FoodCard from "../component/menu/FoodCard"
import axios from "axios"

const MenuPage = () => {
      const [fooditems, setFooditems] = useState([]);
      const navigate=useNavigate()
      useEffect(() => {
    const dashboardData = async () => {
      try {

        const response = await axios.get("http://localhost:3001/food");

        setFooditems(response.data)

      }
      catch (error) {
        console.log(error);

      }
    }
    dashboardData()
  }, []);
  console.log(fooditems)
    return (
        <>
        <Navbar/>
            <div className="menu-search">
                
                    <SearchBar />
              
                    <CategoryFliter />
                </div>

          
      <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-7 gap-4" >
      
          {fooditems.length > 0 ? (
            fooditems.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))
          ) : (
            <p className="text-gray-400 text-sm col-span-3 text-center py-10">
              No users found.
            </p>
          )}
        </div>
         
        </>
    )

}
export default MenuPage