
import { useState } from "react";
import { Mail, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!e.target.reportValidity()) return;

    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <main className="page-container secondary-page">
      <span className="eyebrow">GET IN TOUCH</span>
      <h1>Contact Us</h1>

      <p className="about-intro">
        Have a question or suggestion about Nepal Weather Explorer?
        Send us a message using the form below.
      </p>

      <div className="contact-layout">
        <div className="contact-info">
          <Mail size={38} />
          <h2>We would love to hear from you.</h2>
          <p>
            Your feedback can help improve the application
            and its user experience.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="message">Your Message</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            rows="5"
            required
          />

          <button type="submit">
            Send Message <Send size={17} />
          </button>

          {submitted && (
            <p className="success-message">
              Thank you! Your message was accepted by the demo form.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
