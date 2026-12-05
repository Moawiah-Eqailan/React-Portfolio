import React, { useRef, useState } from "react";
import Swal from "sweetalert2";
import emailjs from "@emailjs/browser";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";

const EMAILJS = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID || "service_690jy0f",
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID || "template_6nr62ur",
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY || "V3p0FG5N2zFM48TQX",
};

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

function validate(data) {
  const errors = {};
  if (data.name.trim().length < 3) errors.name = "Enter your full name (at least 3 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim()) || data.email.length > 70)
    errors.email = "Enter a valid email address, like name@example.com.";
  const digits = data.phone.replace(/\D/g, "");
  if (!/^\+?[0-9\s-]+$/.test(data.phone.trim()) || digits.length < 8 || digits.length > 15)
    errors.phone = "Enter a phone number with 8 to 15 digits.";
  if (data.subject.trim().length < 3) errors.subject = "Add a short subject.";
  if (data.message.trim().length < 10) errors.message = "Write at least 10 characters so I understand your request.";
  return errors;
}

function swalTheme() {
  const css = getComputedStyle(document.documentElement);
  return {
    background: css.getPropertyValue("--surface").trim() || "#fff",
    color: css.getPropertyValue("--ink").trim() || "#161a2e",
    confirmButtonColor: css.getPropertyValue("--accent").trim() || "#4a55e0",
  };
}

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
];

const Contact = () => {
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const form = useRef(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    const found = validate(formData);
    setErrors(found);
    if (Object.keys(found).length) {
      form.current.querySelector("[aria-invalid='true']")?.focus();
      return;
    }

    setSending(true);
    const params = {
      name: formData.name,
      from_name: formData.name,
      user_name: formData.name,
      email: formData.email,
      from_email: formData.email,
      user_email: formData.email,
      reply_to: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      title: formData.subject,
      message: formData.message,
    };

    emailjs
      .send(EMAILJS.serviceId, EMAILJS.templateId, params, { publicKey: EMAILJS.publicKey })
      .then(() => {
        setFormData(EMPTY);
        return Swal.fire({
          title: "Message sent",
          text: "Thanks! I'll get back to you as soon as I can.",
          icon: "success",
          confirmButtonText: "Back to home",
          ...swalTheme(),
        });
      })
      .then((result) => {
        if (result?.isConfirmed) navigate("/");
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        Swal.fire({
          title: "Message not sent",
          text: "Something went wrong while sending. Check your connection and try again, or email me directly.",
          footer: error?.text ? `Details: ${error.status ?? ""} ${error.text}` : undefined,
          icon: "error",
          confirmButtonText: "Try again",
          ...swalTheme(),
        });
      })
      .finally(() => setSending(false));
  };

  return (
    <section className="section contact-page" id="Contact">
      <div className="container contact-wrap">
        <Link to="/" className="back-link">
          <FaArrowLeft aria-hidden="true" /> Back to home
        </Link>

        <div className="section-head">
          <h2 className="title">Let's work together</h2>
          <p className="lead">Tell me about your project and I'll reply by email.</p>
        </div>

        <form ref={form} onSubmit={sendEmail} className="contact-form" noValidate>
          <div className="form-grid">
            {fields.map(({ name, label, type, autoComplete }) => (
              <div className="field" key={name}>
                <label htmlFor={`f-${name}`}>{label}</label>
                <input
                  id={`f-${name}`}
                  className="form-input"
                  type={type}
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  autoComplete={autoComplete}
                  inputMode={name === "phone" ? "tel" : undefined}
                  aria-invalid={errors[name] ? "true" : "false"}
                  aria-describedby={errors[name] ? `e-${name}` : undefined}
                />
                {errors[name] && (
                  <p className="error" id={`e-${name}`} role="alert">
                    {errors[name]}
                  </p>
                )}
              </div>
            ))}

            <div className="field field-wide">
              <label htmlFor="f-message">Your message</label>
              <textarea
                id="f-message"
                className="form-input"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={errors.message ? "e-message" : undefined}
              />
              {errors.message && (
                <p className="error" id="e-message" role="alert">
                  {errors.message}
                </p>
              )}
            </div>
          </div>

          <button className="btn btn-primary submit-btn" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;