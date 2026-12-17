import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deletePost } from "./store/actions/posts";

function PostsPage() {
  const posts = useSelector((state) => state.posts.posts);
  const dispatch = useDispatch();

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
            <button className="btn-danger" onClick={() => dispatch(deletePost(post.id))}>Удалить</button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default PostsPage;