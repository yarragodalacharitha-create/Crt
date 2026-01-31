import { Link } from "react-router-dom";
import "./Navbar.css";
function Navbar() {
  return (
    <div>
      <h1>Welcome to Navigation!</h1>
      <nav className="navbar">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/Register">Register</Link></li>
          {/* <li><Link to="/Landing">Landing</Link></li> */}
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
// import { useState } from "react";
// import { Link } from "react-router-dom";
// import "./Navbar.css";

// function Navbar() {
//   const [isLogin, setIsLogin] = useState(false);

//   return (
//     <div>
//       <h1>Welcome to Navigation!</h1>

//       <nav className="navbar">
//         <ul>
//           {isLogin ? (
//             <>
//               <li><Link to="/">Home</Link></li>
//           <li><Link to="/about">About</Link></li>
//           <li><Link to="/contact">Contact</Link></li>
//           <li><Link to="/login">Login</Link></li>
//          <li><Link to="/Register">Register</Link></li>
//          <li><Link to="/Landing">Landing</Link></li>
//               <li>
//                 <button onClick={() => setIsLogin(false)}>Logout</button>
//               </li>
//             </>
//           ) : (
//             <>
//               <li><Link to="/">Home</Link></li>
//               <li>
//                 <button onClick={() => setIsLogin(true)}>Login</button>
//               </li>
//             </>
//           )}
//         </ul>

//         <img
//           src="https://static.vecteezy.com/system/resources/thumbnails/015/393/864/small/green-healthcare-logo-design-with-human-life-symbol-illustration-concept-vector.jpg"
//           alt="logo"
//           width={50}
//           height={50}
//         />
//       </nav>
//     </div>
//   );
// }

// export default Navbar;

