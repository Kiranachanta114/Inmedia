import { useState } from "react";
import API from "../services/api";

function CreatePost({ onPostCreated }) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const user = localStorage.getItem("user");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim() && !image) {
      alert("Post cannot be empty");
      return;
    }

    const formData = new FormData();
    formData.append("username", user);
    formData.append("content", content);

    if (image) {
      formData.append("image", image);
    }

    await API.post("posts/", formData);

    setContent("");
    setImage(null);
    onPostCreated();
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create Post</h2>

        <form onSubmit={handleSubmit}>
          <textarea
            rows="3"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
          />

          <div style={{ marginTop: "10px" }}>
            <input
              type="file"
              onChange={(e) =>
                setImage(e.target.files[0])
              }
            />
          </div>

          <div style={{ marginTop: "10px" }}>
            <button type="submit">Post</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;
