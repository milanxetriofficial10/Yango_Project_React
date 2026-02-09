import React from "react";
import "./css/Contact.css";

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* Left side: contact info */}
        <div className="contact-info">
          <h2>Contact Us</h2>
          <p>We’d love to hear from you! Reach out for support, inquiries, or partnerships.</p>
          <ul>
            <li><strong>Email:</strong> support@yango.com</li>
            <li><strong>Phone:</strong> +977 123 456 789</li>
            <li><strong>Address:</strong> Yango Headquarters, Kathmandu, Nepal</li>
          </ul>
        </div>

        {/* Right side: Google Map */}
        <div className="contact-map">
          <iframe
            title="Yango Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.555109001889!2d85.30014041504733!3d27.717245232777513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190cde5b1234%3A0x123456abcdef!2sKathmandu%2C%20Nepal!5e0!3m2!1sen!2snp!4v1670000000000!5m2!1sen!2snp"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
