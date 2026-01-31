import Navbar from "../Navbar/Navbar";
import "./Landing.css";
function Landing(){
    return(
        <>
        <div className="Landing">
        <h1>Welcome To HMS</h1>
        <div className="buttons">
        <button>Login</button>
       <button>Register</button>
       {/* <Navbar/> */}
       </div>
       </div>
        </>
    )
}
export default Landing;
