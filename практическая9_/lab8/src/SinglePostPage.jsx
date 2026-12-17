import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

function SinglePostPage() {
  const { id } = useParams();
  const posts = useSelector((state) => state.posts.posts);
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <div>
        <h2>Пост не найден</h2>
        <Link to="/posts">← Вернуться к постам</Link>
      </div>
    );
  }

  return (
    <div className="post-card">
      <Link to="/posts" className="back-link">← Назад к постам</Link>
      <h1>{post.title}</h1>
      <p className="post-date">{post.date}</p>
      <p style={{ whiteSpace: "pre-wrap" }}>{post.text}</p>
    </div>
  );
}
export default SinglePostPage;