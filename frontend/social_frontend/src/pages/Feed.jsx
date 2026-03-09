import { useEffect, useState } from "react";
import API from "../services/api";

function Feed({ refresh }) {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({});
  const [allComments, setAllComments] = useState([]);
  const [search, setSearch] = useState("");

  //Helper: Time Ago
  const timeAgo = (date) => {
    const seconds = Math.floor(
      (new Date() - new Date(date)) / 1000
    );

    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";

    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";

    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";

    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";

    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";

    return Math.floor(seconds) + " seconds ago";
  };

  //Fetch Posts
  const fetchPosts = () => {
    API.get("posts/")
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchPosts();
  }, [refresh]);

  //Fetch Comments
  useEffect(() => {
    API.get("comments/")
      .then((res) => setAllComments(res.data))
      .catch((err) => console.log(err));
  }, []);

  //Delete PoST
  const handleDelete = async (postId) => {
  await API.delete(`posts/${postId}/delete/`, {
    data: {
      username: localStorage.getItem("user"),
    },
  });

  fetchPosts();
  };


  //Like
  const handleLike = async (postId) => {
    await API.post("likes/", {username: localStorage.getItem("user"),post: postId });
    fetchPosts();
  };

  //Edit
  const handleEdit = async (post) => {
    const newText = prompt("Edit post:", post.content);
    if (!newText) return;

    await API.put(`posts/${post.id}/edit/`, {
  username: localStorage.getItem("user"),
  content: newText,
});


    fetchPosts();
  };

  //Comment typing
  const handleCommentChange = (postId, text) => {
    setCommentText({ ...commentText, [postId]: text });
  };

  //Submit Comment
  const handleCommentSubmit = async (postId) => {
    await API.delete(`posts/${postId}/delete/`, {
  data: { username: localStorage.getItem("user") }
});

    setCommentText({ ...commentText, [postId]: "" });

    API.get("comments/").then((res) =>
      setAllComments(res.data)
    );
  };

  //Search FilteR
  const filteredPosts = posts.filter((post) =>
    post.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Posts Feed</h2>

  
      <input
        type="text"
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "15px" }}
      />

      {filteredPosts.map((post) => {
        const postComments = allComments.filter(
          (c) => c.post === post.id
        );

        return (
          <div key={post.id} className="card">
            <strong>@{post.username}</strong>

            <p style={{ color: "gray", fontSize: "12px" }}>
              🕒 {timeAgo(post.created_at)}
            </p>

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
                style={{
                  width: "100%",
                  maxHeight: "350px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginTop: "10px",
                }}
              />
            )}

            {/* Actions */}
            <div style={{ marginTop: "10px" }}>
              <button onClick={() => handleLike(post.id)}>
                ❤️ Like
              </button>

              <button onClick={() => handleEdit(post)}>
                ✏ Edit
              </button>

              <button onClick={() => handleDelete(post.id)}>
                🗑 Delete
              </button>
            </div>

            <p style={{ marginTop: "5px" }}>
              ❤️ {post.likes_count} Likes
            </p>

            {/* Comment input */}
            <div style={{ marginTop: "10px" }}>
              <input
                type="text"
                placeholder="Write comment..."
                value={commentText[post.id] || ""}
                onChange={(e) =>
                  handleCommentChange(post.id, e.target.value)
                }
              />

              <button
                onClick={() => handleCommentSubmit(post.id)}
                style={{ marginTop: "5px" }}
              >
                Comment
              </button>
            </div>

            {/* Comments */}
            <div style={{ marginTop: "8px" }}>
              {postComments.map((c) => (
                <p key={c.id}>💬 {c.text}</p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Feed;
