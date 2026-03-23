function About() {
  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      
      {/* HERO SECTION */}
      <section
        style={{
          background: "linear-gradient(135deg, #ffecd2, #fcb69f)",
          padding: "100px 20px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            fontWeight: "800",
            marginBottom: "20px",
            color: "#333",
          }}
        >
          🐾 About Pet Heaven 🐾
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#444",
            maxWidth: "750px",
            margin: "0 auto",
            lineHeight: "1.6",
          }}
        >
          At Pet Heaven, we believe every pet deserves a loving home and
          every family deserves the unconditional love of a furry friend ❤️
        </p>
      </section>

      {/* ABOUT CONTENT SECTION */}
      <section
        style={{
          padding: "80px 20px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "50px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* IMAGE */}
          <img
            src="data:image/jpeg;base64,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"
            alt="Happy Cat"
            style={{
              width: "400px",
              borderRadius: "20px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            }}
          />

          {/* TEXT */}
          <div style={{ maxWidth: "500px" }}>
            <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
              Who We Are
            </h2>
            <p style={{ fontSize: "18px", lineHeight: "1.7", color: "#555" }}>
              Pet Heaven is a pet adoption platform dedicated to connecting
              rescued and homeless animals with caring families. We work
              closely with shelters and volunteers to ensure every pet
              receives love, medical care, and a second chance at life.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION & VISION SECTION */}
      <section
        style={{
          padding: "80px 20px",
          backgroundColor: "white",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "38px",
            marginBottom: "50px",
            fontWeight: "700",
          }}
        >
          Our Mission & Vision 💖
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            flexWrap: "wrap",
          }}
        >
          <div style={cardStyle}>
            <h3 style={{ color: "#ff6b6b", fontSize: "22px" }}>
              🐶 Our Mission
            </h3>
            <p style={{ color: "#555", lineHeight: "1.6" }}>
              To rescue, rehabilitate, and rehome pets while promoting
              responsible pet ownership and spreading awareness about adoption.
            </p>
          </div>

          <div style={cardStyle}>
            <h3 style={{ color: "#ff6b6b", fontSize: "22px" }}>
              🌍 Our Vision
            </h3>
            <p style={{ color: "#555", lineHeight: "1.6" }}>
              A world where every pet has a loving home and no animal is left
              abandoned or neglected.
            </p>
          </div>
        </div>
      </section>

      {/* SECOND IMAGE SECTION */}
      <section
        style={{
          padding: "80px 20px",
          backgroundColor: "#f9f9f9",
          textAlign: "center",
        }}
      >
        <img
          src="data:image/jpeg;base64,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"
          alt="Happy Family with Dog"
          style={{
            width: "400px",
            borderRadius : "20px",
            borderRadius: "20px",
            boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
          }}
        />

        <p
          style={{
            marginTop: "30px",
            fontSize: "18px",
            maxWidth: "800px",
            marginLeft: "auto",
            marginRight: "auto",
            lineHeight: "1.7",
            color: "#555",
          }}
        >
          Since our beginning, Pet Heaven has helped hundreds of pets find
          their forever homes. Every adoption story fills us with joy and
          motivates us to continue our mission.
        </p>
      </section>
    </div>
  );
}

const cardStyle = {
  backgroundColor: "white",
  width: "320px",
  padding: "30px",
  borderRadius: "20px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
};

export default About;