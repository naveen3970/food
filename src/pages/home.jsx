import Navbar from "../component/layout/Navbar"
import '../app.scss'
import { useNavigate } from "react-router-dom"


const Homepage = () => {
    const navigate = useNavigate()
    return (<>
        <Navbar />
        <div className="homepage">
            <div className="left">

                <div className="greet">
                    <div>
                        _______ welcome _______

                    </div>
                </div>
                <div className="text">
                    <div className="header">ABC HOTEL</div>

                </div>

                <div>
                    <p>
                        Although the skills aren't hard to learn,
                    </p>
                    <p>
                        finding fulfillment in continuouslyserving somebody else something good to eat,
                    </p>
                    <p>
                        is what makes a really good restaurant
                    </p>
                </div>
                <div >
                    <button type="button" className="button " onClick={() => navigate("/menu")}>View menucard</button>
                    <button type="button"  className="button" onClick={()=>navigate("/reserve")}>Reserve Table</button>
                </div>
            </div>
            <div className="right">
                      
            </div>
            <img src="../src/assets/premium_photo-1673108852141-e8c3c22a4a22.avif" alt="" className="img" />
        </div>

    </>)

}
export default Homepage