import { useContext } from "react";
import { AppContext } from "../context/Appcontext";

function AdminDashboard() {
  const { adoptions } = useContext(AppContext);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <h3>All Adoptions</h3>
      {!adoptions || adoptions.length === 0 ? (
        <p>No adoptions available</p>
      ) : (
        adoptions.map((item, index) => (
          <div key={index}>
            {item.petName} - {item.user}
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;