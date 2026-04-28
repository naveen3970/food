import { useNavigate } from "react-router-dom"

const Navbar = () => {
    const navigate = useNavigate()

    return (<>
        <nav>
            <div className="nav">
                <div className="navicon">
                    ABC HOTEL
                </div>

                <div className="navbutton">
                    <span className="cursor" onClick={() => navigate("/menu")}>Menu</span>|
                    <span className="cursor" onClick={() => navigate("/table")}>Reserve Table</span>|
                    <span className="cursor" onClick={() => navigate("/order")}>Orders</span>|
                    <span className="cursor" onClick={() => navigate("/contact")}>contact</span>
                </div>
            </div>
        </nav>
    </>)

}
export default Navbar