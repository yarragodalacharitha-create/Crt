// import { Link } from "react-router-dom";
// import "./Login.css";
//  function Login() {
//   return (
//     <div>
//       <h1>Login Page</h1>
//       <form>
//       <input type="email" placeholder="Username" required />
//       <input type="password" placeholder="Password" required />
//       <Link to="/Home">
//       <button type="submit">Login</button>
//       </Link>
//       <Link to="/login">
//       <button type="submit">Register</button>
//       </Link>
     
//     </form>
//     </div>
//   );
// }
// export default Login;
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();      
    navigate("/Home");       
  };

  return (
    <div>
      <h1>Login Page</h1>

      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Username" required />
        <input type="password" placeholder="Password" required />
        <Link to="/home">
        <button type="submit">Login</button>
        </Link>

        <p>
          New user? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
