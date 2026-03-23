import React from "react";

function Contact() {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "80px 20px",
        background: "linear-gradient(to right, #fdfbfb, #ebedee)",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        
        {/* Heading */}
        <h1
          style={{
            textAlign: "center",
            fontSize: "42px",
            marginBottom: "20px",
            color: "#333",
          }}
        >
          Contact Pet Heaven 🐾
        </h1>

        <p
          style={{
            textAlign: "center",
            fontSize: "18px",
            marginBottom: "50px",
            color: "#555",
          }}
        >
          We'd love to hear from you! Whether you're looking to adopt,
          have questions, or just want to say hello 💖
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "40px",
            justifyContent: "space-between",
          }}
        >
          
          {/* Contact Info Card */}
          <div
            style={{
              flex: "1",
              minWidth: "300px",
              backgroundColor: "#ffffff",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ marginBottom: "20px", color: "#ff6b6b" }}>
              Get in Touch 📞
            </h2>

            <p style={{ fontSize: "16px", marginBottom: "10px" }}>
              📧 Email: support@petheaven.com
            </p>

            <p style={{ fontSize: "16px", marginBottom: "10px" }}>
              📱 Phone: +91 98765 43210
            </p>

            <p style={{ fontSize: "16px", marginBottom: "10px" }}>
              📍 Location: Pune, Maharashtra, India
            </p>

            <p style={{ fontSize: "16px", marginTop: "20px", color: "#555" }}>
              Working Hours:
              <br />
              Mon - Sat: 9:00 AM - 7:00 PM
            </p>
          </div>

          {/* Contact Form */}
          <div
            style={{
              flex: "1",
              minWidth: "300px",
              backgroundColor: "#ffffff",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ marginBottom: "20px", color: "#4e73df" }}>
              Send Us a Message 💌
            </h2>

            <form>
              <input
                type="text"
                placeholder="Your Name"
                style={inputStyle}
              />
              <input
                type="email"
                placeholder="Your Email"
                style={inputStyle}
              />
              <textarea
                placeholder="Your Message"
                rows="4"
                style={inputStyle}
              ></textarea>

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#ff6b6b",
                  color: "white",
                  fontSize: "16px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                Send Message 🚀
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontSize: "14px",
};

export default Contact;