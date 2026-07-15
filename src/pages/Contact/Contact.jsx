import "./Contact.css";

function Contact() {
  return (
    <div className="contact">
      <h1>Contact Us</h1>

      <div className="contact-card">
        <p><strong>Blood Donor Finder</strong></p>
        <p>Email: support@blooddonor.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Address: Hyderabad, Telangana</p>

        <button>Send Message</button>
      </div>
    </div>
  );
}

export default Contact;