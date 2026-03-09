import { useEffect, useState } from "react";
import API from "../services/api";

function Profile() {
  const [posts, setPosts] = useState([]);
  const user = localStorage.getItem("user");
  const [profile, setProfile] = useState(null);


  useEffect(() => {
    API.get("posts/")
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
  API.get("profile/")
    .then(res => setProfile(res.data));
}, []);


  // Temporary filter
  const userPosts = posts.filter(
  p => p.username === user
);


  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

  const formData = new FormData();
    formData.append("profile_image", file);

  await API.put("profile/", formData);
    alert("Profile image updated");
  };

  return (
    <div className="container">
      {/* Profile Header */}
      <div className="card">
        <h2>{user}'s Profile</h2>

        <p style={{ marginTop: "10px" }}>
          Upload Profile Picture:
        </p>

        <input type="file" onChange={handleImageUpload} />
      </div>

      {/* Posts */}
      <h3 style={{ marginTop: "20px" }}>Your Posts</h3>

      {userPosts.map((post) => (
        <div key={post.id} className="card">
          <p>{post.content}</p>

          {post.image && (
            <img
              src={
                post.image.startsWith("http")
                  ? post.image
                  : post.image.startsWith("/media")
                  ? `http://127.0.0.1:8000${post.image}`
                  : `http://127.0.0.1:8000/media/${post.image}`
              }
              alt="post"
              style={{ marginTop: "10px" }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default Profile;
