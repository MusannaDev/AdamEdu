import React, { useState } from "react";
import { Container } from "@mui/material";
import {
  LocationOn,
  Email,
  AccessTime,
} from "@mui/icons-material";
import "./contact.css";

/**
 * Contact Us Component
 * 
 * Design Philosophy: Professional & Clean
 * - Light background with clear hierarchy
 * - Blue accent color (#1976d2) for icons and hover states
 * - Yellow accent (#ffc107) for call-to-action button
 * - Generous spacing and readable typography
 * - Responsive layout with map on left, contact info on right
 * - Mobile-first approach with breakpoints at 600px and 960px
 */

interface ContactFormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        message: "",
      });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="contact-container">
      {/* Map and Contact Info Section */}
      <div className="contact-section">
        <Container maxWidth="lg">
          <div className="contact-grid">
            {/* Map Section */}
            <div className="map-wrapper">
              <iframe
                width="100%"
                height="100%"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890!2d-118.2437!3d34.0522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75dbed57005%3A0xe677a9d6d64908b0!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact Info Section */}
            <div className="contact-info-stack">
              {/* Address Card */}
              <div className="contact-card">
                <div className="card-header">
                  <LocationOn className="card-icon" />
                  <div className="card-content">
                    <div className="card-title">Address</div>
                    <div className="card-text">Tashkent, Uzbekistan</div>
                    <div className="card-text">Seoul, South Korea</div>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="contact-card">
                <div className="card-header">
                  <Email className="card-icon" />
                  <div className="card-content">
                    <div className="card-title">E-Mail</div>
                    <div className="card-text-list">
                      <div className="card-text-item">company@gmail.com</div>
                      <div className="card-text-item">yourmail@gmail.com</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Time Card */}
              <div className="contact-card">
                <div className="card-header">
                  <AccessTime className="card-icon" />
                  <div className="card-content">
                    <div className="card-title">Office Time</div>
                    <div className="card-text-list">
                      <div className="card-text-item">
                        Mon - Thu 9:00 am - 4.00 pm
                      </div>
                      <div className="card-text-item">
                        Thu - Mon 10.00 pm - 5.00 pm
                      </div>
                      <div className="card-text-item">
                        Fri - Sun Office Holiday
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Contact Form Section */}
      <div className="form-section">
        <Container maxWidth="lg">
          <h2 className="form-title">Send Your Message</h2>

          <form className="form-wrapper" onSubmit={handleSubmit}>
            <div className="form-grid">
              {/* First Name */}
              <div className="form-field">
                <label htmlFor="firstName" className="form-label">
                  First Name
                </label>
                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  required
                  className="form-input"
                />
              </div>

              {/* Last Name */}
              <div className="form-field">
                <label htmlFor="lastName" className="form-label">
                  Last Name
                </label>
                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  required
                  className="form-input"
                />
              </div>

              {/* Phone Number */}
              <div className="form-field">
                <label htmlFor="phone" className="form-label">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="form-input"
                />
              </div>

              {/* Email */}
              <div className="form-field">
                <label htmlFor="email" className="form-label">
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="E-mail"
                  required
                  className="form-input"
                />
              </div>

              {/* Message */}
              <div className="form-field form-field-full">
                <label htmlFor="message" className="form-label">
                  Write Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write Your Message"
                  required
                  className="form-textarea"
                />
              </div>

              {/* Submit Button */}
              <div className="form-field form-field-full">
                <button
                  type="submit"
                  className={`submit-button ${submitted ? "submitted" : ""}`}
                >
                  {submitted ? "Message Sent!" : "Send Now"}
                </button>
              </div>
            </div>
          </form>
        </Container>
      </div>
    </div>
  );
}
