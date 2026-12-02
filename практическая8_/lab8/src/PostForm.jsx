import { useState } from "react";

function PostForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) {
      alert("Заполните название и текст поста!");
      return;
    }
    onAdd(title, text);
    setTitle(""); setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-post">
      <input type="text" placeholder="Название поста" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder="Текст поста" value={text} onChange={(e) => setText(e.target.value)} rows="4"></textarea>
      <button type="submit" className="btn__primary">Опубликовать</button>
    </form>
  );
}
export default PostForm;