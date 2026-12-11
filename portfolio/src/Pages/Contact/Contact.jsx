import { useState } from "react";
import { FiMail, FiGithub, FiSend, FiCheckCircle } from "react-icons/fi";

import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:anuoluwajanet90@gmail.com?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
  };

  return (
    <main className="contact">text
      <section className="contact__container">
        <div className="contact__header">
  <p className="contact__small">
    START A CONVERSATION
  </p>

  <h1 className="contact__title">
    Have a project in mind?
  </h1>

  <p className="contact__description">
    Tell me what you're trying to build, what problem
    you're facing or what you'd like to improve.

    Whether it's a website, a full-stack application or
    an existing product, I'm interested in understanding
    the idea and exploring how I can help.
  </p>

  <p className="contact__description">
    Share a few details below and I'll review your message.
  </p>
</div>
      </section>
    </main>
  );
}

// import { FiMail, FiGithub } from "react-icons/fi";

// import "./Contact.css";

// export default function Contact() {
//   return (
//     <main className="content-page contact-page">
//       <section className="content-page__intro">
//         <p className="content-page__eyebrow">05 - Contact</p>
//         <h1>Let&apos;s build something useful.</h1>
//         <p>
//           Have an idea, a question, or a project to discuss? Send a message and
//           I&apos;ll get back to you as soon as I can.
//         </p>
//       </section>

//       <div className="contact-page__links">
//         <a href="mailto:anuoluwajanet90@gmail.com">
//           <FiMail />
//           anuoluwajanet90@gmail.com
//         </a>
//         <a
//           href="https://github.com/mickeyweb1"
//           target="_blank"
//           rel="noreferrer"
//         >
//           <FiGithub />
//           GitHub profile
//         </a>
//       </div>
//     </main>
//   );
// }
