import { Link } from "react-router-dom";
import "./Register.css"
function Register(){
    return(
        <>
       <div class="form-container">
    <h2>Register</h2>
    <form>
      <input type="text" placeholder="Username" required />
      <input type="email" placeholder="Email" required />
      <input type="password" placeholder="Password" required />
      <Link to="/login">
      <button type="submit">Register</button>
      </Link>
    </form>
  </div>
</>
    )
};
export default Register;