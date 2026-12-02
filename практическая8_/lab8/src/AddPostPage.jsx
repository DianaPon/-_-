import { Link, useNavigate } from "react-router-dom";
import PostForm from "./PostForm";

function AddPostPage({ onAdd }) {
  const navigate = useNavigate();
  const handleAddAndRedirect = (title, text) => {
    onAdd(title, text);
    navigate("/posts"); // Возвращаемся в список
  };

  return (
    <div>
      <Link to="/posts" className="back-link">← Назад к постам</Link>
      <h1>Добавление поста</h1>
      <PostForm onAdd={handleAddAndRedirect} />
    </div>
  );
}
export default AddPostPage;