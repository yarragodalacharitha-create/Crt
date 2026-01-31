// import "./Home.css"
// function Home(){
//     return(
// <>

// <h1>Welcome to Home Page</h1>
// <p>Welcome to Our Company
// We build modern web solutions for businesses.</p>
// <img src="https://i.pinimg.com/736x/ef/5d/c5/ef5dc54ca08475e7b9bc8926559a0e56.jpg" width={300} height={300}></img>


// </>
//     );
// }
// export default Home
import "./Home.css";

function Home() {
  return (
    <>
      <div className="home">
        <h1>Welcome to Our Shopping Website</h1>

        <img
          src="https://img.freepik.com/free-vector/gradient-shopping-discount-horizontal-sale-banner_23-2150321996.jpg"
          alt="Shopping Banner"
          className="home-img"
        />

        <p>
          This shopping website is developed as a project using React to
          demonstrate the basic working of an online shopping system.
        </p>

        <p>
          Users can browse products, view details, and understand how modern
          e-commerce websites are designed.
        </p>

        <p>
          The project focuses on simplicity, clean user interface, and
          component-based development.
        </p>

        <p>
          This website can be enhanced in the future by adding login, cart,
          and payment features.
        </p>
      </div>
    </>
  );
}

export default Home;
