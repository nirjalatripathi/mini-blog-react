import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {

  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setBlogs(data.slice(0,5)));
  }, []);

  return (
    <div>
      <h1>Blogs</h1>

      {blogs.map(blog => (
        <div key={blog.id}>
          <h3>{blog.title}</h3>

          <Link to={`/blogs/${blog.id}`}>
            Read More
          </Link>

        </div>
      ))}
    </div>
  );
}