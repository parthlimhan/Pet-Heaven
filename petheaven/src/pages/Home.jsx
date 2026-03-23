import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>

      {/* HERO SECTION */}
      <section
        style={{
          background: "linear-gradient(135deg, #ffecd2, #fcb69f)",
          padding: "120px 20px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "58px",
            marginBottom: "25px",
            fontWeight: "800",
            color: "#333",
            lineHeight: "1.2",
          }}
        >
          🐾 Welcome to{" "}
          <span
            style={{
              color: "#ff6b6b",
              textShadow: "2px 2px 10px rgba(255,107,107,0.3)",
            }}
          >
            Pet Heaven 🐾
          </span>
        </h1>

        <p
          style={{
            fontSize: "22px",
            color: "#444",
            marginBottom: "40px",
            maxWidth: "700px",
            margin: "0 auto 40px auto",
            lineHeight: "1.6",
          }}
        >
          Find your perfect Furry Friend and give them a loving home 🏠
          <p>Adopt, Don't Shop! 🫶</p> 
        </p>

        <Link to="/browse">
          <button
            style={{
              padding: "16px 40px",
              fontSize: "18px",
              borderRadius: "50px",
              border: "none",
              background: "linear-gradient(to right, #ff6b6b, #ff4b4b)",
              color: "white",
              cursor: "pointer",
              fontWeight: "600",
              boxShadow: "0 8px 20px rgba(255,107,107,0.3)",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow =
                "0 12px 25px rgba(255,107,107,0.4)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow =
                "0 8px 20px rgba(255,107,107,0.3)";
            }}
          >
            Explore Pets 🐶
          </button>
        </Link>
      </section>

      {/* FEATURES SECTION */}
      <section
        style={{
          padding: "90px 20px",
          textAlign: "center",
          backgroundColor: "#f9f9f9",
        }}
      >
        <h2
          style={{
            fontSize: "38px",
            marginBottom: "60px",
            fontWeight: "700",
          }}
        >
          Why Choose Pet Heaven?
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "50px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ maxWidth: "280px" }}>
            <h3 style={{ color: "#ff6b6b", fontSize: "22px" }}>
              🐕 Healthy & Vaccinated
            </h3>
            <p style={{ color: "#555", lineHeight: "1.6" }}>
              Every pet undergoes health checks to ensure they are safe and
              ready for adoption.
            </p>
          </div>

          <div style={{ maxWidth: "280px" }}>
            <h3 style={{ color: "#ff6b6b", fontSize: "22px" }}>
              🏠 Loving Homes Only
            </h3>
            <p style={{ color: "#555", lineHeight: "1.6" }}>
              We carefully match pets with families to create lifelong bonds.
            </p>
          </div>

          <div style={{ maxWidth: "280px" }}>
            <h3 style={{ color: "#ff6b6b", fontSize: "22px" }}>
              💖 Simple Adoption
            </h3>
            <p style={{ color: "#555", lineHeight: "1.6" }}>
              Our smooth and transparent adoption process makes it easy for
              you.
            </p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section
        style={{
          padding: "100px 20px",
          textAlign: "center",
          background: "linear-gradient(to right, #ff6b6b, #ff4b4b)",
          color: "white",
        }}
      >
        <h2
          style={{
            fontSize: "40px",
            marginBottom: "25px",
            fontWeight: "700",
          }}
        >
          Your New Best Friend is Waiting 🐾
        </h2>

        <p
          style={{
            fontSize: "20px",
            marginBottom: "40px",
            lineHeight: "1.6",
          }}
        >
          Take the first step toward unconditional love and happiness today.
        </p>

        <Link to="/browse">
          <button
            style={{
              padding: "16px 40px",
              fontSize: "18px",
              borderRadius: "50px",
              border: "none",
              backgroundColor: "white",
              color: "#ff4b4b",
              cursor: "pointer",
              fontWeight: "600",
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
            }}
          >
            Browse Available Pets 🐾
          </button>
        </Link>
      </section>

    </div>
  );
}

export default Home;