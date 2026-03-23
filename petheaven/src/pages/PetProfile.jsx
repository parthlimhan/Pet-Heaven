import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/Appcontext";

function PetProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { pets, favorites = [], setFavorites, currentUser } =
    useContext(AppContext);

  // ✅ FIND PET
  const pet = pets.find((p) => p.pet_id === Number(id));

  // ❌ NOT FOUND
  if (!pet) {
    return (
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h2>❌ Pet not found</h2>
      </div>
    );
  }

  // ⭐ CHECK FAVORITE
  const isFav = favorites.find((f) => f.pet_id === pet.pet_id);

  /* ---------------- FAVORITE ---------------- */
  const handleFavorite = () => {
    if (!currentUser) {
      alert("❌ Please login first!");
      return;
    }

    if (!setFavorites) {
      alert("Favorites not configured in AppContext");
      return;
    }

    if (isFav) {
      setFavorites(favorites.filter((f) => f.pet_id !== pet.pet_id));
    } else {
      setFavorites([...favorites, pet]);
    }
  };

  /* ---------------- ADOPT ---------------- */
  const handleAdopt = () => {
    if (!currentUser) {
      alert("❌ Please login first!");
      return;
    }

    navigate("/adopt", { state: pet });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={pet.image_url} alt={pet.name} style={styles.image} />

        <h2>{pet.name}</h2>
        <p><strong>Species:</strong> {pet.species}</p>
        <p><strong>Breed:</strong> {pet.breed}</p>
        <p style={{ color: "green" }}>
          <strong>Status:</strong> {pet.adoption_status}
        </p>

        {/* BUTTONS */}
        <div style={{ marginTop: "15px" }}>
          <button onClick={handleAdopt} style={styles.button}>
            Adopt 🐾
          </button>

          <button
            onClick={handleFavorite}
            style={{
              ...styles.button,
              backgroundColor: isFav ? "hotpink" : "#333",
            }}
          >
            {isFav ? "Remove ❤️" : "Favorite 🤍"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PetProfile;

/* 🎨 STYLES */
const styles = {
  container: {
    padding: "40px",
    display: "flex",
    justifyContent: "center",
  },

  card: {
    maxWidth: "400px",
    padding: "20px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
  },

  image: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "12px",
    marginBottom: "15px",
  },

  button: {
    padding: "10px 16px",
    margin: "5px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#ff6b6b",
    color: "white",
    cursor: "pointer",
  },
};