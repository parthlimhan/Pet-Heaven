import { useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../context/Appcontext";

function AdoptionForm() {
  const context = useContext(AppContext);

  // 🔥 SAFETY CHECK
  if (!context) {
    return <h2>❌ AppContext not found! Wrap your app properly.</h2>;
  }

  const { currentUser, adoptions = [], setAdoptions } = context;

  const navigate = useNavigate();
  const location = useLocation();

  const selectedPet = location.state;

  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("FORM SUBMITTED");

    // ❌ If context broken
    if (!setAdoptions) {
      alert("❌ setAdoptions not found in AppContext");
      return;
    }

    // ❌ If no pet
    if (!selectedPet) {
      alert("❌ No pet selected! Go from BrowsePets.");
      return;
    }

    // ❌ Validation
    for (let key in formData) {
      if (!formData[key].trim()) {
        alert("❌ Please fill all fields");
        return;
      }
    }

    // ✅ FIXED OBJECT (IMPORTANT 🔥)
    const newAdoption = {
      id: Date.now(),
      petId: selectedPet.pet_id,

      petName: selectedPet.name,

      // ✅ THIS FIXES YOUR IMAGE ISSUE
      image: selectedPet.image_url,

      // ✅ Optional (future use)
      breed: selectedPet.breed,

      user: currentUser?.email || "Guest",
      ...formData,
      status: "Pending"
    };

    console.log("Saving adoption:", newAdoption);

    // ✅ Better state update
    setAdoptions((prev) => [...prev, newAdoption]);

    setSuccess(true);
    alert("✅ Application submitted successfully!");

    setTimeout(() => {
      navigate("/user-dashboard");
    }, 2000);
  };

  return (
    <div style={container}>
      <div style={box}>
        <h2>🐾 Adoption Form 🐾</h2>

        {/* ❌ If opened directly */}
        {!selectedPet && (
          <p style={{ color: "red" }}>
            Please select a pet from Browse Pets first!
          </p>
        )}

        {/* ✅ Pet Info */}
        {selectedPet && (
          <div style={petBox}>
            <img
              src={selectedPet.image_url}
              alt={selectedPet.name}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h3>{selectedPet.name}</h3>
            <p>{selectedPet.breed}</p>
          </div>
        )}

        {success && (
          <p style={{ color: "green" }}>
            Application Submitted! Waiting for Admin Approval.
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <input
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
            style={input}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            style={input}
          />

          <input
            name="address"
            placeholder="Address"
            onChange={handleChange}
            style={input}
          />

          <input
            name="city"
            placeholder="City"
            onChange={handleChange}
            style={input}
          />

          <button type="submit" style={button}>
            Submit Application 🫶
          </button>
        </form>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f0f4f8"
};

const box = {
  background: "white",
  padding: "30px",
  width: "400px",
  borderRadius: "10px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
};

const petBox = {
  marginBottom: "15px",
  textAlign: "center"
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const button = {
  width: "100%",
  padding: "10px",
  background: "#ff6b6b",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default AdoptionForm;