import React from "react";
import "./ContactPage.css";

function ContactPage() {
  return (
    <div className="contact-container">

      {/* LEFT SECTION */}
      <div className="contact-left">
        <p className="contact-small">Contact us</p>

        <h1>
          Let’s Build a Brighter <br />
          Future Together
        </h1>

        <div className="contact-info">
          <h4>Contact Information</h4>
          <p>Address: 123 Windere Solar Avenue,<br/>Dhaka, Bangladesh</p>
          <p>Phone: +880 123 456 789</p>
          <p>Email: info@windere.com</p>
        </div>

        <div className="quick-links">
          <h4>Quick links</h4>
          <p>Home &nbsp;&nbsp; About &nbsp;&nbsp; How It Works &nbsp;&nbsp; Services</p>
        </div>
      </div>


      {/* RIGHT FORM */}
      <div className="contact-form">
        <form>

          <div className="row">
            <input type="text" placeholder="First name"/>
            <input type="text" placeholder="Last name"/>
          </div>

          <input type="email" placeholder="Email address"/>
          <input type="text" placeholder="Phone number"/>

          <textarea placeholder="How can we help you?" rows="6"></textarea>

          <button type="submit">Send Message</button>

        </form>
      </div>

    </div>
  );
}

export default ContactPage;