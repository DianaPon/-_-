import { Link } from "react-router-dom";

function PostsPage({ posts, onDelete }) {
  return (
    <div>
      <h1>Мои посты</h1>
      <Link to="/add" className="btn__primary link-btn">Добавить новый пост</Link>
      <div className="post-list">
        {posts.length === 0 && <p>Постов пока нет...</p>}
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <Link to={`/post/${post.id}`} className="post-link">
              <h3>{post.title}</h3>
            </Link>
            <p className="post-date">{post.date}</p>
            <p>{post.text.substring(0, 100)}...</p>
            <button className="btn-danger" onClick={() => onDelete(post.id)}>Удалить</button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default PostsPage;