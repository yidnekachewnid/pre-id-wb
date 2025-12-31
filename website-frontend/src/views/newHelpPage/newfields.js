import React from "react";
import "./App.css"; // Importing a CSS file for styles

const App = () => {
  return (
    <div className="container">
      <header className="header">
        <div className="logo">
          <img src="path-to-logo" alt="National ID" />
          <h1>National Id</h1>
        </div>
        <div className="language-selector">
          <button>Language</button>
        </div>
      </header>

      <nav className="navigation">
        <ul>
          <li>Home</li>
          <li>Services</li>
          <li>Resources</li>
          <li>Media</li>
          <li>About Us</li>
          <li>Contact Us</li>
        </ul>
      </nav>

      <main className="main-content">
        <div className="side-menu">
          <button>Menu</button>
          <button>Grievance form</button>
          <button>Fayda Update</button>
          <button>Toll free</button>
        </div>

        <section className="content">
          <div className="customer-care">
            <h2>Online Customer Care</h2>
            <p>
              Thank you for contacting our online help desk. Please submit any
              of your inquiries below. You can also visit our online FAQ page
              for more information.
            </p>
          </div>

          <div className="update-fayda">
            <h2>Update Fayda</h2>
            <p>
              Updating your Fayda is the process of updating wrong or mis-filled
              information which might occur during registration. This process is
              currently under development at the moment. We will notify you when
              it becomes available.
            </p>
            <button>Update Now</button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="contact-info">
          <p>
            <strong>Contact</strong>
            <br />
            Bole Welo Sefer Ethio-China Street
            <br />
            Addis Ababa, Ethiopia
            <br />
            Call Us: +251 113 720 006
          </p>
        </div>
        <div className="links">
          <a href="#">Website Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Copyright Policy</a>
          <a href="#">Help</a>
        </div>
        <div className="social-media">
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">LinkedIn</a>
          <a href="#">YouTube</a>
          <a href="#">Instagram</a>
        </div>
        <p>© 2023 National ID Ethiopia. All Right Reserved.</p>
      </footer>
    </div>
  );
};

export default App;
