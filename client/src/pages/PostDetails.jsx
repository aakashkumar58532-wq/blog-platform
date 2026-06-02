import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
function PostDetails() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  // GET SINGLE POST
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/posts/${id}`)
      .then((res) => setPost(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  // GET COMMENTS
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/comments/${id}`)
      .then((res) => setComments(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  // ADD COMMENT
  const addComment = async () => {
    const token = localStorage.getItem("token");

    await axios.post(
      `http://localhost:5000/api/comments/${id}`,
      { text },
      {
        headers: {
          Authorization: token,
        },
      }
    );

    setText("");

    // refresh comments
    const res = await axios.get(
      `http://localhost:5000/api/comments/${id}`
    );
    setComments(res.data);
  };

  if (!post) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      {/* POST */}
      <h1>{post.title}</h1>
      <p>{post.content}</p>

      <hr />

      {/* COMMENTS */}
      <h3>Comments</h3>

      {comments.map((c) => (
        <p key={c._id}>💬 {c.text}</p>
      ))}

      {/* ADD COMMENT */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write comment..."
      />

      <button onClick={addComment}>Add Comment</button>
    </div>
  );
}

export default PostDetails;
