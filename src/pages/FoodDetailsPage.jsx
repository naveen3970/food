import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const FoodDetailsPage = () => {
    const { name } = useParams();
    const [food, setFood] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
        const userData = async () => {
            try {

                const response = await axios.get("http://localhost:3001/food");
                const data = response.data
                const foundName = data.find((u) => u.name === name);
                console.log("Found user:", foundName);
                setFood(foundName);
            }
            catch (error) {
                console.log(error);

            }
        }
        userData()
    }, [name]);

    if (!food) return (<div> loading </div>)
    const rate = Math.floor(food.rating)
    console.log(rate);

    return (<>

        <div className="container-div" >
            <div className="flex flex-col md:flex-row justify-center items-center shadow-lg w-full max-w-2xl mx-auto rounded-xl overflow-hidden bg-white p-10">

                <div className="flex-shrink-0">
                    <img className="rounded-2xl w-50 h-60 object-cover" src={food.image} alt="product image" />
                </div>


                <div className="p-4 flex flex-col items-center md:items-start">
                    <h2 className="text-2xl font-bold text-gray-800">{food.name}</h2>
                    <p className="text-sm text-center md:text-left text-gray-500 my-2">{food.description}</p>

                    <div className="text-lg font-semibold text-green-600 ">Price: ${food.price}</div>
                    <div  >

                        <div>
                            <p>Ingredients</p>
                            <ul className="list-disc list-inside text-sm text-gray-600 mt-2">
                                {food.ingredients?.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <div className="flex justify-center mt-3">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <span key={i}>
                                        <svg
                                            className={`w-5 h-5 ${i < rate ? 'text-yellow-400' : 'text-gray-300'}`}
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
                                        </svg>
                                    </span>
                                ))}
                                <p>{food.rating}/5</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-evenly w-full mt-1">
                        <div className="bg-orange-500 cursor-pointer rounded-lg ">
                            <button className="detailsbtn">Add to Cart</button>
                        </div>
                        <div className="bg-blue-500 cursor-pointer rounded-lg ">
                            <button className="detailsbtn">Order Now</button>

                        </div>
                    </div>


                </div>
            </div>
        </div>








    </>)
}
export default FoodDetailsPage