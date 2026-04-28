import { useNavigate } from "react-router-dom"

const FoodCard = ({ food }) => {
const navigate= useNavigate()
    return (
        <>
            <div className="food-card  " onClick={()=>{navigate(`/menu/${food.name}`)}}>

                <div >
                    <img src={food.image} alt="" className=" rounded-lg object-cover " style={{ width: "220px", height: "220px" }} />
                </div>

                <div className="flex justify-between">

                    <span className="text-lg font-bold">{food.name.length > 15 ? `${food.name.slice(0,15)}...` : food.name}</span>


                    <div className="flex items-center">
                        <svg className="w-5 h-5 text-yellow-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" /></svg>
                        <p className="ms-2 text-sm font-bold text-heading">{food.rating}</p>
                        <span className="w-1 h-1 mx-1.5 bg-neutral-quaternary rounded-full"></span>

                    </div>

                </div>
                <div className="flex justify-evenly">

                    <span >Category: {food.category}</span>
                    <span className="price" >${food.price}</span>
                </div>

                <div>

                </div>

                





            </div>

        </>
    )
}
export default FoodCard