import React, { useRef, useState } from "react";
import Swal from "sweetalert2";
import emailjs from "@emailjs/browser";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { useLanguage } from "../context/LanguageContext";

const EMAILJS = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID || "service_690jy0f",
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID || "template_6nr62ur",
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY || "V3p0FG5N2zFM48TQX",
};

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

function validate(data, msg) {
  const errors = {};
  if (data.name.trim().length < 3) errors.name = msg.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim()) || data.email.length > 70)
    errors.email = msg.email;
  const digits = data.phone.replace(/\D/g, "");
  if (!/^\+?[0-9\s-]+$/.test(data.phone.trim()) || digits.length < 8 || digits.length > 15)
    errors.phone = msg.phone;
  if (data.subject.trim().length < 3) errors.subject = msg.subject;
  if (data.message.trim().length < 10) errors.message = msg.message;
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
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email", dir: "ltr" },
  { name: "phone", type: "tel", autoComplete: "tel", dir: "ltr" },
  { name: "subject", type: "text", autoComplete: "off" },
];

const Contact = () => {
  const { t, isRtl } = useLanguage();
  const c = t.contact;
  const BackIcon = isRtl ? FaArrowRight : FaArrowLeft;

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
    const found = validate(formData, c.errors);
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
          title: c.success.title,
          text: c.success.text,
          icon: "success",
          confirmButtonText: c.success.confirm,
          ...swalTheme(),
        });
      })
      .then((result) => {
        if (result?.isConfirmed) navigate("/");
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        Swal.fire({
          title: c.failure.title,
          text: c.failure.text,
          footer: error?.text ? `${c.failure.details}: ${error.status ?? ""} ${error.text}` : undefined,
          icon: "error",
          confirmButtonText: c.failure.confirm,
          ...swalTheme(),
        });
      })
      .finally(() => setSending(false));
  };

  return (
    <section className="section contact-page" id="Contact">
      <div className="container contact-wrap">
        <Link to="/" className="back-link">
          <BackIcon aria-hidden="true" /> {c.back}
        </Link>

        <div className="section-head">
          <h2 className="title">{c.title}</h2>
          <p className="lead">{c.lead}</p>
        </div>

        <form ref={form} onSubmit={sendEmail} className="contact-form" noValidate>
          <div className="form-grid">
            {fields.map(({ name, type, autoComplete, dir }) => (
              <div className="field" key={name}>
                <label htmlFor={`f-${name}`}>{c.fields[name]}</label>
                <input
                  id={`f-${name}`}
                  className="form-input"
                  type={type}
                  name={name}
                  dir={dir}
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
              <label htmlFor="f-message">{c.fields.message}</label>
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
            {sending ? c.sending : c.send}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;