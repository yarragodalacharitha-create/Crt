// import "./contact.css"
// function Contact(){
//     return(
//         <h1 className="Contact">Welcome to Contact Page!</h1>
       
//     )
// };
// export default Contact;
import "./Contact.css";

function Contact() {
  return (
    <>
      <div className="contact">
        <h1>Contact Our Team</h1>

        <p>
          Feel free to reach out to our support team for any questions or help.
        </p>

        <div className="contact-cards">
          <div className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/219/219983.png"
              alt="Support Manager"
            />
            <h3>Charitha</h3>
            <p>Support Manager</p>
            <p>Email: chari@onlineshop.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>

          <div className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/219/219969.png"
              alt="Customer Executive"
            />
            <h3>Anjali</h3>
            <p>Customer Executive</p>
            <p>Email: anju@onlineshop.com</p>
            <p>Phone: +91 91234 56789</p>
          </div>

          <div className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/219/219970.png"
              alt="Technical Support"
            />
            <h3>Dharini</h3>
            <p>Technical Support</p>
            <p>Email: dharani@onlineshop.com</p>
            <p>Phone: +91 99887 66554</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
