import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/Appcontext";

function BrowsePets() {
  const { pets, setPets, currentUser, favorites, setFavorites } =
    useContext(AppContext);

  const navigate = useNavigate();
  const [speciesFilter, setSpeciesFilter] = useState("All");
  const [filteredPets, setFilteredPets] = useState([]);

  /* ---------------- DEFAULT PETS ---------------- */
  useEffect(() => {
    if (!pets || pets.length === 0) {
      setPets([
        {
          pet_id: 1,
          name: "Buddy",
          species: "Dog",
          breed: "Golden Retriever",
          adoption_status: "Available",
          image_url:
            "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=800&auto=format&fit=crop",
        },
        {
          pet_id: 2,
          name: "Rocky",
          species: "Dog",
          breed: "German Shepherd",
          adoption_status: "Available",
          image_url:
            "https://image.petmd.com/files/inline-images/german-shepherd-3.jpg",
        },
        {
          pet_id: 3,
          name: "Luna",
          species: "Cat",
          breed: "Persian Cat",
          adoption_status: "Available",
          image_url:
            "https://images.unsplash.com/photo-1518791841217-8f162f1e1131",
        },
        {
          pet_id: 4,
          name: "Mittens",
          species: "Cat",
          breed: "Siamese Cat",
          adoption_status: "Available",
          image_url:
            "https://images.unsplash.com/photo-1592194996308-7b43878e84a6",
        },
        {
          pet_id: 5,
          name: "Sky",
          species: "Bird",
          breed: "Parrot",
          adoption_status: "Available",
          image_url:
            "https://images.unsplash.com/photo-1546182990-dffeafbe841d",
        },
        {
          pet_id: 6,
          name: "Rio",
          species: "Bird",
          breed: "Macaw",
          adoption_status: "Available",
          image_url:
            "https://images.unsplash.com/photo-1591198936750-16d8e15edb9e",
        },
      ]);
    }
  }, [pets, setPets]);

  /* ---------------- FILTER ---------------- */
  const handleSearch = () => {
    if (speciesFilter === "All") {
      setFilteredPets(pets);
    } else {
      const result = pets.filter((pet) => pet.species === speciesFilter);
      setFilteredPets(result);
    }
  };

  useEffect(() => {
    setFilteredPets(pets || []);
  }, [pets]);

  /* ---------------- FAVORITE ---------------- */
  const handleFavorite = (pet) => {
    if (!currentUser) {
      alert("❌ Please login first!");
      return;
    }

    const exists = favorites.find((f) => f.pet_id === pet.pet_id);

    if (exists) {
      setFavorites(favorites.filter((f) => f.pet_id !== pet.pet_id));
    } else {
      setFavorites([...favorites, pet]);
    }
  };

  /* ---------------- ADOPT ---------------- */
  const handleAdopt = (pet) => {
    if (!currentUser) {
      alert("❌ Please login first!");
      return;
    }
    navigate("/adopt", { state: pet });
  };

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* HEADER */}
      <section
        style={{
          background: "linear-gradient(135deg, #ffecd2, #fcb69f)",
          padding: "70px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "45px", fontWeight: "800" }}>
          🐾 Browse Available Pets 🐾
        </h1>
      </section>

      {/* FILTER */}
      <section
        style={{
          padding: "30px",
          display: "flex",
          justifyContent: "center",
          gap: "15px",
        }}
      >
        <select
          value={speciesFilter}
          onChange={(e) => setSpeciesFilter(e.target.value)}
          style={inputStyle}
        >
          <option value="All">All Species</option>
          <option value="Dog">Dog</option>
          <option value="Cat">Cat</option>
          <option value="Bird">Bird</option>
        </select>

        <button onClick={handleSearch} style={searchButtonStyle}>
          Search 🔍
        </button>
      </section>

      {/* CARDS */}
      <section
        style={{
          padding: "50px 20px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "25px",
          backgroundColor: "#f9f9f9",
        }}
      >
        {(filteredPets || []).map((pet) => {
          const isFav = favorites.find(
            (f) => f.pet_id === pet.pet_id
          );

          return (
            <div key={pet.pet_id} style={cardStyle}>
              <Link
                to={`/pet/${pet.pet_id}`}
                style={{ textDecoration: "none", color: "#333" }}
              >
                <img src={pet.image_url} alt={pet.name} style={imageStyle} />
                <h2>{pet.name}</h2>
                <p>{pet.breed}</p>
                <p style={{ color: "green", fontWeight: "bold" }}>
                  {pet.adoption_status}
                </p>
              </Link>

              <div style={{ marginTop: "10px" }}>
                <button onClick={() => handleAdopt(pet)} style={buttonStyle}>
                  Adopt 🐾
                </button>

                <button
                  onClick={() => handleFavorite(pet)}
                  style={{
                    ...buttonStyle,
                    backgroundColor: isFav ? "hotpink" : "#333",
                  }}
                >
                  {isFav ? "Remove ❤️" : "Favorite 🤍"}
                </button>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const cardStyle = {
  width: "260px",
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "15px",
  textAlign: "center",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
};

const imageStyle = {
  width: "100%",
  height: "180px",
  objectFit: "cover",
  borderRadius: "12px",
};

const buttonStyle = {
  padding: "8px 14px",
  margin: "5px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#ff6b6b",
  color: "white",
  cursor: "pointer",
};

const inputStyle = {
  padding: "8px 12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const searchButtonStyle = {
  padding: "8px 16px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#ff6b6b",
  color: "white",
  cursor: "pointer",
};

export default BrowsePets;