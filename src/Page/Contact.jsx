import React, { useState } from "react";
import PageHeader from "../Components/PageHeader";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [charCount, setCharCount] = useState(0);

  const contactMethods = [
    {
      id: 1,
      icon: "📩",
      title: "Email",
      content: "support@shopeasy.com",
      detail: "Reply within 24 hours",
    },
    {
      id: 2,
      icon: "📞",
      title: "Phone",
      content: "+254 (070) 024-5284",
      detail: "Mon-Fri, 9am-6pm",
    },
    {
      id: 3,
      icon: "📍",
      title: "Office",
      content: "Afya Center",
      detail: "Nairobi, Kenya",
    },
    {
      id: 4,
      icon: "💬",
      title: "Live Chat",
      content: "Available on our site",
      detail: "Typically replies in minutes",
    },
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject) {
      newErrors.subject = "Please select a subject";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    if (id === "message") {
      setCharCount(value.length);
    }

    // Clear error for this field when user starts typing
    if (errors[id]) {
      setErrors((prev) => ({
        ...prev,
        [id]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);

      // Simulate API call
      setTimeout(() => {
        console.log("Message sent:", formData);
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setCharCount(0);
        setIsSubmitting(false);

        // Clear success message after 5 seconds
        setTimeout(() => setSubmitStatus(null), 5000);
      }, 1500);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("support@shopeasy.com");
    alert("Email copied to clipboard!");
  };

  const handleCall = () => {
    window.location.href = "tel:+254070024284";
  };

  return (
    <main className="page">
      <PageHeader title="Contact Us" subtitle="We'd love to hear from you!" />
      <div className="container">
        <div className="contact-layout">
          <div className="contact-form-box">
            <h2>Send us a Message</h2>
            <p>Fill in the form and we'll reply within 24 hours.</p>

            {submitStatus === "success" && (
              <div
                style={{
                  padding: "1rem",
                  backgroundColor: "#d4edda",
                  border: "1px solid #c3e6cb",
                  borderRadius: "4px",
                  color: "#155724",
                  marginBottom: "1.5rem",
                }}
              >
                ✓ Thank you! Your message has been sent successfully. We'll get
                back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && (
                    <span style={{ color: "#dc3545", fontSize: "0.85rem" }}>
                      {errors.name}
                    </span>
                  )}
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <span style={{ color: "#dc3545", fontSize: "0.85rem" }}>
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="subject">Subject</label>
                <select
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                >
                  <option value="">Choose a topic...</option>
                  <option value="order-issue">Order Issue</option>
                  <option value="return-refund">Return/Refund</option>
                  <option value="product-inquiry">Product Inquiry</option>
                  <option value="shipping">Shipping</option>
                  <option value="other">Other</option>
                </select>
                {errors.subject && (
                  <span style={{ color: "#dc3545", fontSize: "0.85rem" }}>
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "0.5rem",
                  }}
                >
                  <label htmlFor="message">Message</label>
                  <small style={{ color: "#999" }}>
                    {charCount}/500 characters
                  </small>
                </div>
                <textarea
                  id="message"
                  rows="5"
                  placeholder="How can we help you?"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength="500"
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: errors.message
                      ? "2px solid #dc3545"
                      : "1px solid #ddd",
                    borderRadius: "4px",
                    fontFamily: "inherit",
                  }}
                ></textarea>
                {errors.message && (
                  <span style={{ color: "#dc3545", fontSize: "0.85rem" }}>
                    {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{
                  opacity: isSubmitting ? 0.6 : 1,
                  cursor: isSubmitting ? "not-allowed" : "pointer",
                }}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          <aside className="contact-info-box">
            <h2>Other Ways to Reach Us</h2>

            {contactMethods.map((method) => (
              <div
                key={method.id}
                className="contact-item"
                style={{
                  padding: "1.5rem",
                  borderBottom: "1px solid #eee",
                  transition: "background-color 0.2s ease",
                }}
              >
                <div className="contact-method">
                  <span style={{ fontSize: "1.5rem" }}>{method.icon}</span>
                </div>
                <h4 style={{ marginTop: "0.5rem" }}>{method.title}</h4>
                <p style={{ margin: "0.5rem 0", fontWeight: "500" }}>
                  {method.id === 1 ? (
                    <button
                      onClick={handleCopyEmail}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#667eea",
                        cursor: "pointer",
                        textDecoration: "underline",
                      }}
                    >
                      {method.content}
                    </button>
                  ) : method.id === 2 ? (
                    <button
                      onClick={handleCall}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#667eea",
                        cursor: "pointer",
                        textDecoration: "underline",
                      }}
                    >
                      {method.content}
                    </button>
                  ) : (
                    method.content
                  )}
                </p>
                <small style={{ color: "#999" }}>{method.detail}</small>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Contact;
