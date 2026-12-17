import { Link, useNavigate } from "react-router-dom";
import PostForm from "./PostForm";

function AddPostPage() {
  const navigate = useNavigate();
  const handleAdded = () => navigate("/posts");

  return (
    <div>
      <Link to="/posts" className="back-link">← Назад к постам</Link>
      <h1>Добавление поста</h1>
      <PostForm onAdded={handleAdded} />
    </div>
  );
}
export default AddPostPage;