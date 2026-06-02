import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/posts"
    );

    setPosts(res.data);
  };

  return (
    <div>
      <h1>All Blog Posts</h1>

      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px"
          }}
        >
          <h2>{post.title}</h2>
          <p>{post.content}</p>
          <Link to={`/post/${post._id}`}>
  Read More
</Link>
        </div>
      ))}
    </div>
  );
}

export default Home;
