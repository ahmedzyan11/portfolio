import "./Contact.css";
import { useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.subject ||
      !form.message
    ) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);
    emailjs
    .send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setLoading(false);
  
      alert("✅ Message sent successfully!");
  
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    })
    .catch((error) => {
      console.error(error);
  
      setLoading(false);
  
      alert("❌ Failed to send message.");
    });

  };

  return (
    <section className="contact" id="contact">

      <div className="container">

        <span className="section-title">
          Contact
        </span>

        <h2>Get In Touch</h2>

        <p className="contact-text">
          Have a project or internship opportunity?
          Feel free to contact me.
        </p>

        <div className="contact-container">

          <div className="contact-info">

            <div className="info-card">

              <FaEnvelope />

              <div>
                <h4>Email</h4>
                <p>ahmedzyan58@gmail.com</p>
              </div>

            </div>

            <div className="info-card">

              <FaPhoneAlt />

              <div>
                <h4>Phone</h4>
                <p>+20 101 651 3868</p>
              </div>

            </div>

            <div className="info-card">

              <FaMapMarkerAlt />

              <div>
                <h4>Location</h4>
                <p>Egypt</p>
              </div>

            </div>

          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
            />
<button type="submit" disabled={loading}>
  {loading ? "Sending..." : "Send Message"}
</button>

          </form>

        </div>

      </div>

    </section>
  );
}