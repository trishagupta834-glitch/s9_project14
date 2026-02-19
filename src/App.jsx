// App.jsx (or App.js)
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc"); // "asc" or "desc"

  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
      })
      .catch((error) => console.error("Error fetching users:", error));
  }, []);

  const sortByAge = () => {
    const sortedUsers = [...users];
    if (sortOrder === "asc") {
      sortedUsers.sort((a, b) => a.age - b.age);
      setSortOrder("desc");
    } else {
      sortedUsers.sort((a, b) => b.age - a.age);
      setSortOrder("asc");
    }
    setUsers(sortedUsers);
  };

  return (
    <>
      <button onClick={sortByAge}>
        Sort by Age {sortOrder === "asc" ? "▲" : "▼"}
      </button>

      <div className="users-container">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <a
              href={user.image}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-link"
            >
              <img
                src={user.image}
                alt={`${user.firstName} ${user.lastName}`}
                className="profile-img"
              />
            </a>
            <h3>
              {user.firstName} {user.lastName}
            </h3>
            <p><strong>City:</strong> {user.address?.city || "N/A"}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Age:</strong> {user.age}</p>
            {/* You can add more fields like gender, email, etc. if needed */}
          </div>
        ))}
      </div>
    </>
  );
}

export default App;