import { useContext } from "react";
import { AppContext } from "../context/Appcontext";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const { currentUser, adoptions, favorites, logout } =
    useContext(AppContext);

  const navigate = useNavigate();

  const myAdoptions = (adoptions || []).filter(
    (item) => item.user === currentUser?.email
  );

  const myFavorites = favorites || [];

  // 🔴 LOGOUT
  const handleLogout = () => {
    logout && logout();
    navigate("/");
  };

  // 🟢 OPEN PET PROFILE
  const openPetProfile = (pet) => {
    navigate("/pet-profile", { state: pet }); // ✅ IMPORTANT
  };

  // 🟢 STATUS STYLE
  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return { color: "green" };
      case "Rejected":
        return { color: "red" };
      default:
        return { color: "orange" };
    }
  };

  // 🟢 STATUS TEXT
  const getStatusText = (status) => {
    switch (status) {
      case "Approved":
        return "Adopted ❤️";
      case "Rejected":
        return "Rejected ❌";
      default:
        return "Approval Pending ⏳";
    }
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h2 style={styles.heading}>User Dashboard 🐾</h2>

        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout 🚪
        </button>
      </div>

      {/* USER INFO */}
      <div style={styles.card}>
        <h3 style={styles.subHeading}>Welcome 👤</h3>
        <p style={styles.text}>
          {currentUser?.email || "Guest User"}
        </p>
      </div>

      {/* ADOPTIONS */}
      <div style={styles.card}>
        <h3 style={styles.subHeading}>🐶 My Adoptions</h3>

        {myAdoptions.length === 0 ? (
          <p style={styles.empty}>No adoptions yet</p>
        ) : (
          <div style={styles.grid}>
            {myAdoptions.map((item, index) => (
              <div key={index} style={styles.itemCard}>
                <img
                  src={item.image || "https://via.placeholder.com/150"}
                  alt={item.petName || item.name}
                  style={styles.image}
                />

                <h4 style={styles.petName}>
                  {item.petName || item.name}
                </h4>

                <p
                  style={{
                    ...styles.smallText,
                    ...getStatusStyle(item.status),
                  }}
                >
                  {getStatusText(item.status)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FAVORITES */}
      <div style={styles.card}>
        <h3 style={styles.subHeading}>⭐ My Favorites</h3>

        {myFavorites.length === 0 ? (
          <p style={styles.empty}>No favorites yet</p>
        ) : (
          <div style={styles.grid}>
            {myFavorites.map((item, index) => (
              <div
                key={index}
                style={styles.itemCard}
                onClick={() => openPetProfile(item)} // ✅ CLICK ENABLED
              >
                <img
                  src={item.image || "https://via.placeholder.com/150"}
                  alt={item.name}
                  style={styles.image}
                />

                <h4 style={styles.petName}>
                  {item.name || item.petName}
                </h4>

                <p style={styles.smallText}>Favorite 💛</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;

/* 🎨 STYLES */
const styles = {
  container: {
    padding: "30px",
    maxWidth: "1000px",
    margin: "auto",
    fontFamily: "Arial, sans-serif",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },

  heading: {
    color: "#333",
  },

  logoutBtn: {
    backgroundColor: "#ff4d4d",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },

  subHeading: {
    marginBottom: "15px",
    color: "#444",
  },

  text: {
    fontSize: "16px",
    color: "#555",
  },

  empty: {
    color: "#888",
    fontStyle: "italic",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
  },

  itemCard: {
    backgroundColor: "#f9f9f9",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    cursor: "pointer", // ✅ clickable cursor
    transition: "0.3s",
  },

  image: {
    width: "200px",
    height: "120px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },

  petName: {
    marginBottom: "8px",
    color: "#222",
  },

  smallText: {
    fontSize: "14px",
    color: "#777",
  },
};