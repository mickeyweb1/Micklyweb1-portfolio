
import { useState } from "react";
import {
  FiMail,
  FiGithub,
  FiSend,
  FiMessageCircle,
  FiArrowUpRight,
} from "react-icons/fi";

import "./Contact.css";

const WHATSAPP_NUMBER = "2347062640714";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello Kayode! I found your portfolio and would like to discuss a project.

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="contact">
      <div className="contact__container">
        <section className="contact__header">
          <p className="contact__eyebrow">
            <span className="contact__eyebrow-line" />
            LET'S WORK TOGETHER
          </p>

          <h1 className="contact__title">
            Have an idea?
            <br />
            <span>Let's build it.</span>
          </h1>

          <p className="contact__description">
            Every useful product starts with a problem worth solving.
            If you have an idea, need a website, want to improve an existing
            application, or simply want to discuss a project, I'd like to
            hear about it.
          </p>

          <p className="contact__description">
            Tell me what you're working on. I'll review the details and
            get back to you through WhatsApp.
          </p>
        </section>

        <section className="contact__content">
          <aside className="contact__info">
            <div>
              <p className="contact__info-label">GET IN TOUCH</p>
              <h2>Let's start a conversation.</h2>
              <p>
                Have a question or a project in mind? Use the form or
                contact me directly.
              </p>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__direct-link"
            >
              <span className="contact__direct-icon">
                <FiMessageCircle />
              </span>

              <span>
                <small>WHATSAPP</small>
                <strong>Start a conversation</strong>
              </span>

              <FiArrowUpRight className="contact__direct-arrow" />
            </a>

            <a
              href="https://github.com/mickeyweb1"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__direct-link"
            >
              <span className="contact__direct-icon">
                <FiGithub />
              </span>

              <span>
                <small>GITHUB</small>
                <strong>Explore my projects</strong>
              </span>

              <FiArrowUpRight className="contact__direct-arrow" />
            </a>

            <div className="contact__availability">
              <span className="contact__availability-dot" />
              Open to discussing new projects
            </div>
          </aside>

          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__form-heading">
              <p className="contact__info-label">SEND A MESSAGE</p>
              <h2>Tell me about your project.</h2>
              <p>
                Complete the form below. Your message will open in WhatsApp
                so you can review and send it.
              </p>
            </div>

            <div className="contact__field-row">
              <div className="contact__field">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  maxLength={80}
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  maxLength={120}
                />
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What would you like to discuss?"
                value={formData.subject}
                onChange={handleChange}
                required
                maxLength={120}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="6"
                placeholder="Tell me about your idea, project, or question..."
                value={formData.message}
                onChange={handleChange}
                required
                minLength={10}
                maxLength={2000}
              />
            </div>

            <button className="contact__submit" type="submit">
              <span>Continue to WhatsApp</span>
              <FiSend />
            </button>

            <p className="contact__form-note">
              <FiMessageCircle />
              WhatsApp will open with your message ready to send.
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
