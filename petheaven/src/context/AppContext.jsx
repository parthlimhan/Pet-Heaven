import { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

function AppContextProvider({ children }) {
  /* ---------------- USERS ---------------- */
  const [users, setUsers] = useState([
    {
      email: "admin@gmail.com",
      password: "123",
      role: "admin",
    },
    {
      email: "user@gmail.com",
      password: "123",
      role: "user",
    },
  ]);

  /* ---------------- CURRENT USER ---------------- */
  const [currentUser, setCurrentUser] = useState(null);

  /* ---------------- PETS ---------------- */
  const [pets, setPets] = useState([]);

  /* ---------------- FAVORITES ---------------- */
  const [favorites, setFavorites] = useState([]);

  /* ---------------- ✅ ADOPTIONS (ADDED) ---------------- */
  const [adoptions, setAdoptions] = useState([]);

  /* ---------------- LOAD FROM LOCAL STORAGE ---------------- */
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    const storedFavorites = localStorage.getItem("favorites");

    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }

    if (storedFavorites) {
      setFavorites(JSON.parse(storedFavorites));
    }
  }, []);

  /* ---------------- SAVE TO LOCAL STORAGE ---------------- */
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [currentUser, favorites]);

  /* ---------------- LOGIN ---------------- */
  const login = (email, password) => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      setCurrentUser(user);
      return { success: true };
    } else {
      return { success: false, message: "Invalid credentials" };
    }
  };

  /* ---------------- LOGOUT ---------------- */
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AppContext.Provider
      value={{
        users,
        setUsers,
        currentUser,
        setCurrentUser,
        login,
        logout,
        pets,
        setPets,
        favorites,
        setFavorites,
        adoptions,      // ✅ ADDED
        setAdoptions,   // ✅ ADDED
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export default AppContextProvider;