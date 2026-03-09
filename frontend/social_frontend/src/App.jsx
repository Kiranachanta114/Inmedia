import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Feed from "./pages/Feed";
import CreatePost from "./pages/CreatePost";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

function App() {
  const [refresh, setRefresh] = useState(false);

  const reloadFeed = () => {
    setRefresh(!refresh);
  };

  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div>
      <div className="navbar">
        <h2>Social Media App</h2>

        <div className="nav-links">
          <span className="user-info">
            Logged in as: {user || "Guest"}
          </span>
              
          <Link to="/">Feed</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>

          {user && (
            <button onClick={handleLogout}>Logout</button>
          )}
        </div>
      </div>

  
      <Routes>
        <Route
          path="/"
          element={
            <>
              <CreatePost onPostCreated={reloadFeed} />
              <Feed refresh={refresh} />
            </>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}

export default App;
