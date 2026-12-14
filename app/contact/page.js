"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const target = e.target;
    setFormData({ ...formData, [target.name]: target.value });
  };

  /* this site is a demo, so the form only shows how it would respond */
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("This is a demo site, so your message was not sent.");
  };

  return (
    <div className="container">
      <div className="contact">
        <h1 className="heading">Contact Me</h1>
        <p className="description">Wanna work with Me? Contact Here!</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Your message here..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" className="submit-button">
            <i className="fa-solid fa-arrow-right"></i>
            Send Message
          </button>
        </form>
        {status && (
          <p className="form-status" role="status">
            {status}
          </p>
        )}
      </div>
    </div>
  );
}
